from hashlib import sha256
import json
import secrets
from time import time

from flask import Blueprint, current_app, render_template, redirect, url_for, request, flash, session
from flask_login import current_user, login_required
from itsdangerous import BadData, URLSafeTimedSerializer
from sqlalchemy.exc import SQLAlchemyError
from .. import db
from . import cli_research, conference_research, tracker_core as TrackerModel
from .hotel import hotel_core as HotelModel
from .restaurant import restaurant_core as RestaurantModel
from .form import EventForm, SubmissionForm, TravelDocForm, TagForm
from ..utils.utils import form_to_dict
from ..db_class.db import Tag, Event

tracker_blueprint = Blueprint(
    'tracker',
    __name__,
    template_folder='templates',
    static_folder='static'
)


# ─── Events ──────────────────────────────────────────────────────────

@tracker_blueprint.route("/events")
@login_required
def events():
    page = request.args.get('page', 1, type=int)
    tag_filter = request.args.get('tag', None, type=int)
    search = request.args.get('search', None)
    upcoming = request.args.get('upcoming', None)
    past = request.args.get('past', None)
    last_edition = request.args.get('last_edition', '1')
    events_paginated = TrackerModel.get_all_events(
        tag_filter=tag_filter,
        upcoming_only=bool(upcoming),
        past_only=bool(past),
        search=search,
        last_edition_only=(last_edition == '1'),
        page=page
    )
    tags = TrackerModel.get_all_tags()
    return render_template("tracker/events.html", events=events_paginated, tags=tags,
                           current_tag=tag_filter, search=search, last_edition=last_edition)


@tracker_blueprint.route("/events/<int:event_id>")
@login_required
def event_detail(event_id):
    event = TrackerModel.get_event(event_id)
    if not event:
        flash("Event not found", "error")
        return redirect(url_for('tracker.events'))
    hotels = HotelModel.get_event_hotels(event_id)
    restaurants = RestaurantModel.get_event_restaurants(event_id)
    from ..db_class.db import UserEvent
    user_event = UserEvent.query.filter_by(user_id=current_user.id, event_id=event_id).first()
    editions = TrackerModel.get_all_editions(event_id)
    return render_template("tracker/event_detail.html", event=event, hotels=hotels,
                           restaurants=restaurants, user_event=user_event, editions=editions)


@tracker_blueprint.route("/events/<int:event_id>/editions")
@login_required
def event_editions(event_id):
    event = TrackerModel.get_event(event_id)
    if not event:
        flash("Event not found", "error")
        return redirect(url_for('tracker.events'))
    editions = TrackerModel.get_all_editions(event_id)
    return render_template("tracker/event_editions.html", event=event, editions=editions)


@tracker_blueprint.post("/events/research")
@login_required
def research_conference():
    query = request.form.get("query", "").strip()
    if not 2 <= len(query) <= 2048:
        return {"error": "Describe the conference in 2–2048 characters."}, 400
    mode = request.form.get("mode", "ollama")
    if mode not in {"ollama", "codex", "claude", "codex-qwen", "claude-qwen"}:
        return {"error": "Choose a supported conference research provider."}, 400
    try:
        if mode == "ollama":
            key = (current_app.config.get("OLLAMA_API_KEY") or "").strip()
            if not key:
                return {"error": "Set OLLAMA_API_KEY on the server or choose a different research provider."}, 503
            sources = conference_research.find_sources(query, key)
            suggestions = conference_research.extract_facts(query, sources) if sources else []
        else:
            provider = mode.split("-")[0]
            worker = current_user.research_worker
            suggestions = cli_research.lookup(
                query, provider, use_qwen=mode.endswith("-qwen"),
                worker_port=worker.port if worker else None,
                worker_token=worker.token if worker else None,
            )
    except conference_research.ResearchError as error:
        return {"error": str(error)}, error.status_code
    return {"suggestions": suggestions}


EVENT_REVIEW_PAGE_SIZE = 12


def _event_reviews():
    now = time()
    return {token: review for token, review in session.get("event_import_reviews", {}).items()
            if now - review["updated_at"] < 3600 and review["user"] == current_user.get_id()}


def _research_event_import(search, provider):
    worker = current_user.research_worker
    return cli_research.lookup_events(search, provider, worker_port=worker.port if worker else None,
                                      worker_token=worker.token if worker else None)


def _event_review_choices(review):
    events = review["events"]
    if "updated_at" not in review:
        return {str(index): event for index, event in enumerate(events)}
    # A checkbox keeps referring to the same event if another tab continues the review.
    return {sha256(json.dumps(cli_research.event_identity(event)).encode()).hexdigest(): event for event in events}


def _render_event_review(review, token, *, fragment=False, **context):
    template = "event_import_review.html" if fragment else "event_import.html"
    return render_template(f"tracker/{template}", **review, token=token,
                           provider_label=cli_research.CLI_PROVIDERS[review.get("provider", "codex")],
                           choices_by_event=_event_review_choices(review), page_size=EVENT_REVIEW_PAGE_SIZE, **context)


def _event_review_summary(review, token):
    return {"review": token, "url": url_for("tracker.event_import_review", token=token),
            "count": len(review["events"]), "pending": review["next_sources"]}


@tracker_blueprint.route("/events/import", methods=["GET", "POST"])
@login_required
def event_import():
    if request.method == "GET":
        return render_template("tracker/event_import.html")

    urls = request.form.get("urls", "").strip()
    focus = request.form.get("focus", "").strip()
    provider = request.form.get("provider", "codex")
    wants_json = request.accept_mimetypes.best == "application/json"
    try:
        if provider not in cli_research.CLI_PROVIDERS:
            raise conference_research.ResearchError("Choose Codex or Claude as the research provider.", 400)
        search = cli_research.event_search_request([line.strip() for line in urls.splitlines() if line.strip()], focus)
        events, next_sources, notices = _research_event_import(search, provider)
    except conference_research.ResearchError as error:
        if wants_json:
            return {"error": str(error)}, error.status_code
        return render_template("tracker/event_import.html", error=str(error), urls=urls, focus=focus,
                               provider=provider), error.status_code
    review = {"user": current_user.get_id(), "events": events, "next_sources": next_sources, "notices": notices,
              "urls": urls, "focus": focus, "provider": provider, "updated_at": time()}
    token = None
    if events or wants_json:
        token = secrets.token_urlsafe(24)
        reviews = _event_reviews()
        reviews[token] = review
        session["event_import_reviews"] = reviews
    if wants_json:
        return _event_review_summary(review, token)
    return _render_event_review(review, token)


@tracker_blueprint.get("/events/import/review/<token>")
@login_required
def event_import_review(token):
    review = _event_reviews().get(token)
    if review is None:
        return {"error": "This review expired. Run the search again."}, 404
    return _render_event_review(review, token, fragment=True), 200, {"Cache-Control": "no-store"}


@tracker_blueprint.post("/events/import/more")
@login_required
def continue_event_import():
    token = request.form.get("review", "")
    reviews = _event_reviews()
    review = reviews.get(token)
    wants_json = request.accept_mimetypes.best == "application/json"
    if review is None:
        error = "This review expired or is invalid. Run the search again."
        if wants_json:
            return {"error": error}, 400
        return render_template("tracker/event_import.html", error=error), 400

    choices = set(request.form.getlist("event"))
    old_count = len(review["events"])
    last_page = (old_count - 1) // EVENT_REVIEW_PAGE_SIZE
    after = review["next_sources"]
    if wants_json:
        requested_sources = set(request.form.getlist("source"))
        after = {url: cursor for url, cursor in after.items() if url in requested_sources}
    if not after:
        if wants_json:
            return _event_review_summary(review, token)
        return _render_event_review(review, token, choices=choices, page=last_page)

    try:
        search = cli_research.event_search_request(list(after), review["focus"], after=after)
        events, next_sources, notices = _research_event_import(search, review.get("provider", "codex"))
    except conference_research.ResearchError as error:
        if wants_json:
            return {"error": str(error)}, error.status_code
        return _render_event_review(review, token, choices=choices, page=last_page, error=str(error)), error.status_code

    review["events"] = cli_research.merge_event_results([*review["events"], *events])
    review["next_sources"] = {url: cursor for url, cursor in review["next_sources"].items() if url not in after}
    review["next_sources"].update(next_sources)
    # Replace notices for retried URLs while keeping warnings from other sources.
    review["notices"] = [notice for notice in review["notices"] if notice["url"] not in after] + notices
    review["updated_at"] = time()
    session["event_import_reviews"] = reviews
    if wants_json:
        return _event_review_summary(review, token)
    added = len(review["events"]) - old_count
    page = old_count // EVENT_REVIEW_PAGE_SIZE if added else last_page
    review_status = f"{added} more {'event' if added == 1 else 'events'} found." if added else "No new events found on this pass."
    return _render_event_review(review, token, choices=choices, page=page, review_status=review_status)


@tracker_blueprint.post("/events/import/save")
@login_required
def save_event_import():
    token = request.form.get("review", "")
    review = _event_reviews().get(token)
    if review is None:
        # A review opened before the upgrade can still be imported using its signed token.
        serializer = URLSafeTimedSerializer(current_app.secret_key, salt="event-import-review")
        try:
            review = serializer.loads(token, max_age=3600)
        except BadData:
            review = None
    if review is None or review["user"] != current_user.get_id():
        return render_template("tracker/event_import.html", error="This review expired or is invalid. Run the search again."), 400

    choices = set(request.form.getlist("event"))
    choices_by_event = _event_review_choices(review)
    if not choices or not choices <= choices_by_event.keys():
        return _render_event_review(review, token, error="Select at least one event from this review."), 400
    selected = [
        {field: fact["value"] for field, fact in event.items() if field != "cfp_limit"}
        for choice, event in choices_by_event.items() if choice in choices
    ]
    try:
        added = TrackerModel.import_events(selected, current_user.id)
    except SQLAlchemyError:
        db.session.rollback()
        current_app.logger.exception("Could not save selected events")
        return _render_event_review(review, token, choices=choices,
                                    error="EventTracker could not save the selected events. Try again."), 500

    skipped = len(selected) - added
    message = f"Imported {added} {'event' if added == 1 else 'events'}."
    if skipped:
        message += f" Skipped {skipped} {'duplicate' if skipped == 1 else 'duplicates'}."
    flash(message, "success" if added else "info")
    return redirect(url_for("tracker.events"), code=303)


@tracker_blueprint.route("/events/add", methods=['GET', 'POST'])
@login_required
def add_event():
    form = EventForm()
    form.tag_ids.choices = [(t.id, t.name) for t in TrackerModel.get_all_tags()]
    form.previous_edition_id.choices = [(0, '-- None --')] + [
        (e.id, f"{e.name} ({e.start_date.year if e.start_date else '?'})") 
        for e in Event.query.order_by(Event.start_date.desc()).all()
    ]
    if form.validate_on_submit():
        data = form_to_dict(form)
        data['tag_ids'] = form.tag_ids.data
        data['previous_edition_id'] = form.previous_edition_id.data or None
        TrackerModel.create_event(data, current_user.id)
        flash("Event created", "success")
        return redirect(url_for('tracker.events'))
    return render_template("tracker/event_form.html", form=form, title="Add Event")


@tracker_blueprint.route("/events/<int:event_id>/edit", methods=['GET', 'POST'])
@login_required
def edit_event(event_id):
    event = TrackerModel.get_event(event_id)
    if not event:
        flash("Event not found", "error")
        return redirect(url_for('tracker.events'))
    form = EventForm(obj=event)
    form.tag_ids.choices = [(t.id, t.name) for t in TrackerModel.get_all_tags()]
    form.previous_edition_id.choices = [(0, '-- None --')] + [
        (e.id, f"{e.name} ({e.start_date.year if e.start_date else '?'})")
        for e in Event.query.filter(Event.id != event_id).order_by(Event.start_date.desc()).all()
    ]
    if form.validate_on_submit():
        data = form_to_dict(form)
        data['tag_ids'] = form.tag_ids.data
        data['previous_edition_id'] = form.previous_edition_id.data or None
        TrackerModel.edit_event(event_id, data, current_user.id)
        flash("Event updated", "success")
        return redirect(url_for('tracker.event_detail', event_id=event_id))
    else:
        if request.method == 'GET':
            form.tag_ids.data = [t.id for t in event.tags]
            form.previous_edition_id.data = event.previous_edition_id or 0
    return render_template("tracker/event_form.html", form=form, title="Edit Event", event=event)


@tracker_blueprint.route("/events/<int:event_id>/new-edition", methods=['GET', 'POST'])
@login_required
def new_edition(event_id):
    source = TrackerModel.get_event(event_id)
    if not source:
        flash("Event not found", "error")
        return redirect(url_for('tracker.events'))
    form = EventForm()
    form.tag_ids.choices = [(t.id, t.name) for t in TrackerModel.get_all_tags()]
    form.previous_edition_id.choices = [(0, '-- None --')] + [
        (e.id, f"{e.name} ({e.start_date.year if e.start_date else '?'})")
        for e in Event.query.order_by(Event.start_date.desc()).all()
    ]
    if form.validate_on_submit():
        data = form_to_dict(form)
        data['tag_ids'] = form.tag_ids.data
        data['previous_edition_id'] = form.previous_edition_id.data or None
        new_event = TrackerModel.create_event(data, current_user.id)
        flash("New edition created", "success")
        return redirect(url_for('tracker.event_detail', event_id=new_event.id))
    # Pre-fill form from source event
    form.name.data = source.name
    form.description.data = source.description
    form.address.data = source.address
    form.city.data = source.city
    form.country.data = source.country
    form.website.data = source.website
    form.cfp_url.data = source.cfp_url
    form.tag_ids.data = [t.id for t in source.tags]
    form.previous_edition_id.data = source.id
    return render_template("tracker/event_form.html", form=form,
                           title=f"New Edition of {source.name}", source_event=source)


@tracker_blueprint.route("/events/<int:event_id>/delete", methods=['POST'])
@login_required
def delete_event(event_id):
    TrackerModel.delete_event(event_id, current_user.id)
    flash("Event deleted", "success")
    return redirect(url_for('tracker.events'))


@tracker_blueprint.route("/events/<int:event_id>/register", methods=['POST'])
@login_required
def register_event(event_id):
    TrackerModel.register_user_event(current_user.id, event_id, 'registered')
    flash("Registered for event", "success")
    return redirect(url_for('tracker.event_detail', event_id=event_id))


@tracker_blueprint.route("/events/<int:event_id>/unregister", methods=['POST'])
@login_required
def unregister_event(event_id):
    TrackerModel.unregister_user_event(current_user.id, event_id)
    flash("Unregistered from event", "success")
    return redirect(url_for('tracker.event_detail', event_id=event_id))


# ─── Submissions ─────────────────────────────────────────────────────

@tracker_blueprint.route("/submissions")
@login_required
def submissions():
    subs = TrackerModel.get_user_submissions(current_user.id)
    return render_template("tracker/submissions.html", submissions=subs)


@tracker_blueprint.route("/submissions/add", methods=['GET', 'POST'])
@login_required
def add_submission():
    form = SubmissionForm()
    form.event_id.choices = [(e.id, e.name) for e in Event.query.order_by(Event.start_date.desc()).all()]
    if form.validate_on_submit():
        data = form_to_dict(form)
        TrackerModel.create_submission(data, current_user.id)
        flash("Submission created", "success")
        return redirect(url_for('tracker.submissions'))
    return render_template("tracker/submission_form.html", form=form, title="Add Submission")


@tracker_blueprint.route("/submissions/<int:sub_id>/edit", methods=['GET', 'POST'])
@login_required
def edit_submission(sub_id):
    sub = TrackerModel.get_submission(sub_id)
    if not sub or sub.user_id != current_user.id:
        flash("Submission not found", "error")
        return redirect(url_for('tracker.submissions'))
    form = SubmissionForm(obj=sub)
    form.event_id.choices = [(e.id, e.name) for e in Event.query.order_by(Event.start_date.desc()).all()]
    if form.validate_on_submit():
        data = form_to_dict(form)
        TrackerModel.edit_submission(sub_id, data)
        flash("Submission updated", "success")
        return redirect(url_for('tracker.submissions'))
    return render_template("tracker/submission_form.html", form=form, title="Edit Submission")


@tracker_blueprint.route("/submissions/<int:sub_id>/delete", methods=['POST'])
@login_required
def delete_submission(sub_id):
    sub = TrackerModel.get_submission(sub_id)
    if sub and sub.user_id == current_user.id:
        TrackerModel.delete_submission(sub_id)
        flash("Submission deleted", "success")
    return redirect(url_for('tracker.submissions'))


# ─── Travel Documents ───────────────────────────────────────────────

@tracker_blueprint.route("/travel")
@login_required
def travel_docs():
    docs = TrackerModel.get_user_travel_docs(current_user.id)
    return render_template("tracker/travel_docs.html", documents=docs)


@tracker_blueprint.route("/travel/add", methods=['GET', 'POST'])
@login_required
def add_travel_doc():
    form = TravelDocForm()
    form.event_id.choices = [(0, '-- None --')] + [(e.id, e.name) for e in Event.query.order_by(Event.start_date.desc()).all()]
    if form.validate_on_submit():
        data = form_to_dict(form)
        if data.get('event_id') == 0:
            data['event_id'] = None
        TrackerModel.create_travel_doc(data, current_user.id)
        flash("Document created", "success")
        return redirect(url_for('tracker.travel_docs'))
    return render_template("tracker/travel_doc_form.html", form=form, title="Add Travel Document")


@tracker_blueprint.route("/travel/<int:doc_id>/edit", methods=['GET', 'POST'])
@login_required
def edit_travel_doc(doc_id):
    doc = TrackerModel.get_travel_doc(doc_id)
    if not doc or doc.user_id != current_user.id:
        flash("Document not found", "error")
        return redirect(url_for('tracker.travel_docs'))
    form = TravelDocForm(obj=doc)
    form.event_id.choices = [(0, '-- None --')] + [(e.id, e.name) for e in Event.query.order_by(Event.start_date.desc()).all()]
    if form.validate_on_submit():
        data = form_to_dict(form)
        if data.get('event_id') == 0:
            data['event_id'] = None
        TrackerModel.edit_travel_doc(doc_id, data)
        flash("Document updated", "success")
        return redirect(url_for('tracker.travel_docs'))
    return render_template("tracker/travel_doc_form.html", form=form, title="Edit Travel Document")


@tracker_blueprint.route("/travel/<int:doc_id>/delete", methods=['POST'])
@login_required
def delete_travel_doc(doc_id):
    doc = TrackerModel.get_travel_doc(doc_id)
    if doc and doc.user_id == current_user.id:
        TrackerModel.delete_travel_doc(doc_id)
        flash("Document deleted", "success")
    return redirect(url_for('tracker.travel_docs'))


# ─── Map ────────────────────────────────────────────────────────────

@tracker_blueprint.route("/map")
@login_required
def map():
    events = Event.query.order_by(Event.start_date.desc()).all()
    return render_template("tracker/map.html", events=events)


# ─── Calendar ────────────────────────────────────────────────────────

@tracker_blueprint.route("/calendar")
@login_required
def calendar():
    return render_template("tracker/calendar.html")


# ─── Stats ───────────────────────────────────────────────────────────

@tracker_blueprint.route("/stats")
@login_required
def stats():
    return render_template("tracker/stats.html")


# ─── Tags ────────────────────────────────────────────────────────────

@tracker_blueprint.route("/tags", methods=['GET', 'POST'])
@login_required
def tags():
    form = TagForm()
    if form.validate_on_submit():
        TrackerModel.create_tag(form.name.data, form.color.data)
        flash("Tag created", "success")
        return redirect(url_for('tracker.tags'))
    all_tags = TrackerModel.get_all_tags()
    return render_template("tracker/tags.html", tags=all_tags, form=form)


@tracker_blueprint.route("/tags/<int:tag_id>/delete", methods=['POST'])
@login_required
def delete_tag(tag_id):
    TrackerModel.delete_tag(tag_id)
    flash("Tag deleted", "success")
    return redirect(url_for('tracker.tags'))
