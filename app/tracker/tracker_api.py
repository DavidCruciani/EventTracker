from flask import request
from flask_restx import Namespace, Resource, fields
from ..decorators import api_required
from ..utils.utils import get_user_api
from . import tracker_core as TrackerCore

tracker_ns = Namespace("tracker", description="Event tracker endpoints")

# ─── Models ──────────────────────────────────────────────────────────

event_model = tracker_ns.model('Event', {
    'name': fields.String(required=True),
    'description': fields.String(),
    'address': fields.String(),
    'city': fields.String(),
    'country': fields.String(),
    'start_date': fields.String(description='YYYY-MM-DD'),
    'end_date': fields.String(description='YYYY-MM-DD'),
    'website': fields.String(),
    'rating': fields.Integer(min=1, max=5),
    'cfp_url': fields.String(),
    'cfp_deadline': fields.String(description='YYYY-MM-DD'),
    'cfp_reminder_date': fields.String(description='YYYY-MM-DD'),
    'tag_ids': fields.List(fields.Integer),
})

submission_model = tracker_ns.model('Submission', {
    'event_id': fields.Integer(required=True),
    'title': fields.String(required=True),
    'abstract': fields.String(),
    'status': fields.String(enum=['draft', 'submitted', 'accepted', 'rejected', 'waitlisted']),
    'tool_id': fields.Integer(),
    'submitted_date': fields.String(description='YYYY-MM-DD'),
})

travel_doc_model = tracker_ns.model('TravelDocument', {
    'event_id': fields.Integer(),
    'title': fields.String(required=True),
    'doc_type': fields.String(enum=['visa', 'insurance', 'booking', 'authorization', 'custom']),
    'content': fields.String(),
    'valid_from': fields.String(description='YYYY-MM-DD'),
    'valid_to': fields.String(description='YYYY-MM-DD'),
})

tag_model = tracker_ns.model('Tag', {
    'name': fields.String(required=True),
    'color': fields.String(description='Hex color like #0d6efd'),
})



# ─── Events ──────────────────────────────────────────────────────────

@tracker_ns.route('/events')
class EventList(Resource):
    method_decorators = [api_required]

    @tracker_ns.doc(params={
        'page': 'Page number', 'per_page': 'Items per page',
        'tag': 'Filter by tag ID', 'upcoming': 'Only upcoming',
        'past': 'Only past', 'cfp': 'Only events with open CFP', 'search': 'Search by name'
    })
    def get(self):
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 20, type=int)
        tag = request.args.get('tag', None, type=int)
        upcoming = request.args.get('upcoming', None)
        past = request.args.get('past', None)
        cfp = request.args.get('cfp', None)
        cfp_only = str(cfp).lower() in ('1', 'true', 'yes', 'on')
        search = request.args.get('search', None)
        events = TrackerCore.get_all_events(
            tag_filter=tag, upcoming_only=bool(upcoming),
            past_only=bool(past), cfp_only=cfp_only, search=search,
            page=page, per_page=per_page
        )
        return {
            "events": [e.to_json() for e in events.items],
            "total": events.total,
            "pages": events.pages,
            "page": events.page
        }, 200

    @tracker_ns.expect(event_model)
    def post(self):
        user = get_user_api(request.headers.get("X-API-KEY"))
        if not request.json or 'name' not in request.json:
            return {"message": "Name is required"}, 400
        event = TrackerCore.create_event(request.json, user.id if user else None)
        return {"message": "Event created", "event": event.to_json()}, 201


@tracker_ns.route('/events/<int:event_id>')
class EventDetail(Resource):
    method_decorators = [api_required]

    def get(self, event_id):
        event = TrackerCore.get_event(event_id)
        if not event:
            return {"message": "Event not found"}, 404
        return event.to_json(), 200

    @tracker_ns.expect(event_model)
    def put(self, event_id):
        if not request.json:
            return {"message": "No data provided"}, 400
        user = get_user_api(request.headers.get("X-API-KEY"))
        event = TrackerCore.edit_event(event_id, request.json, user.id if user else None)
        if not event:
            return {"message": "Event not found"}, 404
        return {"message": "Event updated", "event": event.to_json()}, 200

    def delete(self, event_id):
        user = get_user_api(request.headers.get("X-API-KEY"))
        if TrackerCore.delete_event(event_id, user.id if user else None):
            return {"message": "Event deleted"}, 200
        return {"message": "Event not found"}, 404


@tracker_ns.route('/events/<int:event_id>/register')
class EventRegister(Resource):
    method_decorators = [api_required]

    def post(self, event_id):
        user = get_user_api(request.headers.get("X-API-KEY"))
        status = request.json.get('status', 'registered') if request.json else 'registered'
        ue = TrackerCore.register_user_event(user.id, event_id, status)
        return {"message": "Registered", "attendance": ue.to_json()}, 200

    def delete(self, event_id):
        user = get_user_api(request.headers.get("X-API-KEY"))
        TrackerCore.unregister_user_event(user.id, event_id)
        return {"message": "Unregistered"}, 200


# ─── Calendar ────────────────────────────────────────────────────────

@tracker_ns.route('/calendar')
class CalendarEvents(Resource):
    method_decorators = [api_required]

    def get(self):
        show_cfp = request.args.get('show_cfp', '0')
        show_cfp_flag = str(show_cfp).lower() in ('1', 'true', 'yes', 'on')
        events = TrackerCore.get_all_events_for_calendar(show_cfp=show_cfp_flag)
        return events, 200


# ─── Map ─────────────────────────────────────────────────────────────

@tracker_ns.route('/map')
class MapEvents(Resource):
    method_decorators = [api_required]

    def get(self):
        event_id = request.args.get('event_id', None, type=int)
        data = TrackerCore.get_all_data_for_map(event_id=event_id)
        return data, 200


# ─── Stats ───────────────────────────────────────────────────────────

@tracker_ns.route('/stats')
class Stats(Resource):
    method_decorators = [api_required]

    def get(self):
        user = get_user_api(request.headers.get("X-API-KEY"))
        stats = TrackerCore.get_stats(user.id if user else None)
        return stats, 200


# ─── Submissions ─────────────────────────────────────────────────────

@tracker_ns.route('/submissions')
class SubmissionList(Resource):
    method_decorators = [api_required]

    def get(self):
        user = get_user_api(request.headers.get("X-API-KEY"))
        status = request.args.get('status', None)
        subs = TrackerCore.get_user_submissions(user.id, status)
        return [s.to_json() for s in subs], 200

    @tracker_ns.expect(submission_model)
    def post(self):
        user = get_user_api(request.headers.get("X-API-KEY"))
        if not request.json:
            return {"message": "No data"}, 400
        sub = TrackerCore.create_submission(request.json, user.id)
        return {"message": "Submission created", "submission": sub.to_json()}, 201


@tracker_ns.route('/submissions/<int:sub_id>')
class SubmissionDetail(Resource):
    method_decorators = [api_required]

    def get(self, sub_id):
        sub = TrackerCore.get_submission(sub_id)
        if not sub:
            return {"message": "Not found"}, 404
        return sub.to_json(), 200

    @tracker_ns.expect(submission_model)
    def put(self, sub_id):
        if not request.json:
            return {"message": "No data"}, 400
        sub = TrackerCore.edit_submission(sub_id, request.json)
        if not sub:
            return {"message": "Not found"}, 404
        return {"message": "Updated", "submission": sub.to_json()}, 200

    def delete(self, sub_id):
        if TrackerCore.delete_submission(sub_id):
            return {"message": "Deleted"}, 200
        return {"message": "Not found"}, 404



# ─── Travel Documents ───────────────────────────────────────────────

@tracker_ns.route('/travel')
class TravelDocList(Resource):
    method_decorators = [api_required]

    def get(self):
        user = get_user_api(request.headers.get("X-API-KEY"))
        event_id = request.args.get('event_id', None, type=int)
        docs = TrackerCore.get_user_travel_docs(user.id, event_id)
        return [d.to_json() for d in docs], 200

    @tracker_ns.expect(travel_doc_model)
    def post(self):
        user = get_user_api(request.headers.get("X-API-KEY"))
        if not request.json:
            return {"message": "No data"}, 400
        doc = TrackerCore.create_travel_doc(request.json, user.id)
        return {"message": "Document created", "document": doc.to_json()}, 201


@tracker_ns.route('/travel/<int:doc_id>')
class TravelDocDetail(Resource):
    method_decorators = [api_required]

    def get(self, doc_id):
        doc = TrackerCore.get_travel_doc(doc_id)
        if not doc:
            return {"message": "Not found"}, 404
        return doc.to_json(), 200

    @tracker_ns.expect(travel_doc_model)
    def put(self, doc_id):
        if not request.json:
            return {"message": "No data"}, 400
        doc = TrackerCore.edit_travel_doc(doc_id, request.json)
        if not doc:
            return {"message": "Not found"}, 404
        return {"message": "Updated", "document": doc.to_json()}, 200

    def delete(self, doc_id):
        if TrackerCore.delete_travel_doc(doc_id):
            return {"message": "Deleted"}, 200
        return {"message": "Not found"}, 404


# ─── Tags ────────────────────────────────────────────────────────────

@tracker_ns.route('/tags')
class TagList(Resource):
    method_decorators = [api_required]

    def get(self):
        tags = TrackerCore.get_all_tags()
        return [t.to_json() for t in tags], 200

    @tracker_ns.expect(tag_model)
    def post(self):
        if not request.json or 'name' not in request.json:
            return {"message": "Name is required"}, 400
        tag = TrackerCore.create_tag(request.json['name'], request.json.get('color', '#0d6efd'))
        return {"message": "Tag created", "tag": tag.to_json()}, 201


@tracker_ns.route('/tags/<int:tag_id>')
class TagDetail(Resource):
    method_decorators = [api_required]

    def delete(self, tag_id):
        if TrackerCore.delete_tag(tag_id):
            return {"message": "Deleted"}, 200
        return {"message": "Not found"}, 404


# Tools API removed per user preference


# ─── User Events ────────────────────────────────────────────────────

@tracker_ns.route('/my-events')
class MyEvents(Resource):
    method_decorators = [api_required]

    def get(self):
        user = get_user_api(request.headers.get("X-API-KEY"))
        status = request.args.get('status', None)
        events = TrackerCore.get_user_events(user.id, status)
        return [ue.to_json() for ue in events], 200


# ─── CFP Reminders ──────────────────────────────────────────────────

@tracker_ns.route('/cfp-reminders')
class CfpReminders(Resource):
    method_decorators = [api_required]

    def get(self):
        user = get_user_api(request.headers.get("X-API-KEY"))
        events = TrackerCore.get_cfp_reminders(user.id)
        return [e.to_json() for e in events], 200


# ─── Team Calendar ──────────────────────────────────────────────────

@tracker_ns.route('/team-calendar')
class TeamCalendar(Resource):
    method_decorators = [api_required]

    def get(self):
        user = get_user_api(request.headers.get("X-API-KEY"))
        if not user or not user.team_id:
            return [], 200
        show_cfp = request.args.get('show_cfp', '0')
        show_cfp_flag = str(show_cfp).lower() in ('1', 'true', 'yes', 'on')
        team_events = TrackerCore.get_team_events(user.team_id)
        result = []
        for ue in team_events:
            ev = ue.event
            if ev:
                if ev.start_date:
                    entry = ev.to_calendar_json()
                    u = TrackerCore.db.session.get(TrackerCore.User, ue.user_id)
                    entry['extendedProps']['attendee'] = u.username() if u else 'Unknown'
                    result.append(entry)
                if show_cfp_flag and ev.cfp_deadline:
                    color = '#dc3545'
                    u = TrackerCore.db.session.get(TrackerCore.User, ue.user_id)
                    cfp_entry = {
                        "id": f"cfp-{ev.id}",
                        "title": f"{ev.name} (CFP)",
                        "start": ev.cfp_deadline.isoformat(),
                        "end": ev.cfp_deadline.isoformat(),
                        "color": color,
                        "url": f"/events/{ev.id}",
                        "extendedProps": {
                            "city": ev.city,
                            "country": ev.country,
                            "tags": [t.name for t in ev.tags],
                            "cfp": True,
                            "attendee": u.username() if u else 'Unknown'
                        }
                    }
                    result.append(cfp_entry)
        return result, 200



# ─── Register sub-feature APIs ───────────────────────────────────────

from .hotel.hotel_api import register_hotel_api
from .restaurant.restaurant_api import register_restaurant_api

register_hotel_api(tracker_ns)
register_restaurant_api(tracker_ns)
