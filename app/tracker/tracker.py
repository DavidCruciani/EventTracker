from flask import Blueprint, render_template, redirect, url_for, request, flash
from flask_login import current_user, login_required
from . import tracker_core as TrackerModel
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


# Need db import for delete routes
from .. import db
