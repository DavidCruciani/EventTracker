from datetime import date, datetime

from sqlalchemy import exists
from sqlalchemy.orm import aliased

from .. import db
from ..db_class.db import (
    Event, Tag, Submission, UserEvent,
    TravelDocument, Team, User, event_tags,
    Hotel, Restaurant
)


# ─── Tags ────────────────────────────────────────────────────────────

def get_all_tags():
    return Tag.query.order_by(Tag.name).all()

def get_tag(tag_id):
    return db.session.get(Tag, tag_id)

def create_tag(name, color='#0d6efd'):
    tag = Tag(name=name, color=color)
    db.session.add(tag)
    db.session.commit()
    return tag

def edit_tag(tag_id, name, color):
    tag = db.session.get(Tag, tag_id)
    if not tag:
        return None
    tag.name = name
    tag.color = color
    db.session.commit()
    return tag

def delete_tag(tag_id):
    tag = db.session.get(Tag, tag_id)
    if tag:
        db.session.delete(tag)
        db.session.commit()
        return True
    return False


# ─── Events ──────────────────────────────────────────────────────────

def get_all_events(tag_filter=None, upcoming_only=False, past_only=False, cfp_only=False, search=None, last_edition_only=False, page=1, per_page=20):
    query = Event.query
    if tag_filter:
        query = query.filter(Event.tags.any(Tag.id == tag_filter))
    if upcoming_only:
        query = query.filter(Event.start_date >= date.today())
    if past_only:
        query = query.filter(Event.start_date < date.today())
    if cfp_only:
        query = query.filter(Event.cfp_deadline >= date.today())
    if search:
        query = query.filter(Event.name.ilike(f'%{search}%'))
    if last_edition_only:
        EventAlias = aliased(Event)
        # Exclude if a direct successor has a later start_date
        has_newer_successor = exists().where(
            EventAlias.previous_edition_id == Event.id,
            EventAlias.start_date > Event.start_date
        )
        # Exclude if a direct predecessor has a later start_date
        has_newer_predecessor = exists().where(
            Event.previous_edition_id == EventAlias.id,
            EventAlias.start_date > Event.start_date
        )
        query = query.filter(~has_newer_successor, ~has_newer_predecessor)
    return query.order_by(Event.start_date.desc().nullslast()).paginate(page=page, per_page=per_page)

def get_event(event_id):
    return db.session.get(Event, event_id)

def get_upcoming_events(limit=10):
    return Event.query.filter(
        Event.start_date >= date.today()
    ).order_by(Event.start_date.asc()).limit(limit).all()

def get_events_with_open_cfp():
    return Event.query.filter(
        Event.cfp_deadline >= date.today()
    ).order_by(Event.cfp_deadline.asc()).all()

def get_cfp_reminders(user_id):
    today = date.today()
    return Event.query.filter(
        Event.cfp_reminder_date <= today,
        Event.cfp_deadline >= today
    ).all()

def _event_values(data, user_id):
    return dict(
        name=data['name'],
        description=data.get('description'),
        address=data.get('address'),
        city=data.get('city'),
        country=data.get('country'),
        start_date=_parse_date(data.get('start_date')),
        end_date=_parse_date(data.get('end_date')),
        website=data.get('website'),
        rating=data.get('rating'),
        cfp_url=data.get('cfp_url'),
        cfp_deadline=_parse_date(data.get('cfp_deadline')),
        cfp_reminder_date=_parse_date(data.get('cfp_reminder_date')),
        previous_edition_id=data.get('previous_edition_id') or None,
        latitude=data.get('latitude') or None,
        longitude=data.get('longitude') or None,
        created_by=user_id
    )


def create_event(data, user_id=None):
    event = Event(**_event_values(data, user_id))
    # Handle tags
    tag_ids = data.get('tag_ids', [])
    if tag_ids:
        tags = Tag.query.filter(Tag.id.in_(tag_ids)).all()
        event.tags = tags

    db.session.add(event)
    db.session.commit()
    return event


def import_events(events, user_id):
    added = 0
    table = Event.__table__
    for data in events:
        values = _event_values(data, user_id)
        existing = db.select(Event.id).where(Event.name == values['name'], Event.start_date == values['start_date'])
        if values['start_date'] is None:
            existing = existing.where(Event.website == values['website'])

        # SQLite serializes writers, so checking and inserting in one statement also handles retries.
        row = db.select(*(db.literal(value, type_=table.c[field].type) for field, value in values.items()))
        result = db.session.execute(table.insert().from_select(list(values), row.where(~existing.exists())))
        added += result.rowcount
    db.session.commit()
    return added


def edit_event(event_id, data, user_id=None):
    event = db.session.get(Event, event_id)
    if not event:
        return None

    for field in ['name', 'description', 'address', 'city', 'country',
                  'website', 'cfp_url', 'latitude', 'longitude']:
        if field in data and data[field] is not None:
            setattr(event, field, data[field])

    if 'rating' in data and data['rating'] is not None:
        try:
            setattr(event, 'rating', int(data['rating']))
        except (ValueError, TypeError):
            pass

    for field in ['start_date', 'end_date', 'cfp_deadline', 'cfp_reminder_date']:
        if field in data:
            setattr(event, field, _parse_date(data[field]))

    if 'previous_edition_id' in data:
        prev_id = data['previous_edition_id']
        event.previous_edition_id = int(prev_id) if prev_id else None

    if 'tag_ids' in data:
        tag_ids = data['tag_ids']
        if tag_ids:
            tags = Tag.query.filter(Tag.id.in_(tag_ids)).all()
            event.tags = tags
        else:
            event.tags = []

    db.session.commit()
    return event

def delete_event(event_id, user_id=None):
    event = db.session.get(Event, event_id)
    if event:
        db.session.delete(event)
        db.session.commit()
        return True
    return False

def get_all_events_for_calendar(show_cfp=False):
    events = Event.query.all()
    result = []
    for e in events:
        if e.start_date:
            result.append(e.to_calendar_json())
        # optionally include CFP deadline as a calendar entry
        if show_cfp and e.cfp_deadline:
            color = '#dc3545'  # red for CFP
            entry = {
                "id": f"cfp-{e.id}",
                "title": f"{e.name} (CFP)",
                "start": e.cfp_deadline.isoformat(),
                "end": e.cfp_deadline.isoformat(),
                "color": color,
                "url": f"/events/{e.id}",
                "extendedProps": {
                    "city": e.city,
                    "country": e.country,
                    "tags": [t.name for t in e.tags],
                    "cfp": True
                }
            }
            result.append(entry)
    return result


def get_all_events_for_map():
    events = Event.query.filter(
        Event.latitude.isnot(None),
        Event.longitude.isnot(None)
    ).all()
    result = []
    for e in events:
        result.append({
            "id": e.id,
            "name": e.name,
            "city": e.city,
            "country": e.country,
            "start_date": e.start_date.isoformat() if e.start_date else None,
            "latitude": e.latitude,
            "longitude": e.longitude,
            "is_upcoming": e.is_upcoming,
            "tags": [{"name": t.name, "color": t.color} for t in e.tags],
        })
    return result


def get_all_data_for_map(event_id=None):
    # Events
    events_q = Event.query.filter(Event.latitude.isnot(None), Event.longitude.isnot(None))
    if event_id:
        events_q = events_q.filter(Event.id == event_id)
    events = []
    for e in events_q.all():
        events.append({
            "type": "event",
            "id": e.id,
            "name": e.name,
            "city": e.city,
            "country": e.country,
            "start_date": e.start_date.isoformat() if e.start_date else None,
            "latitude": e.latitude,
            "longitude": e.longitude,
            "is_upcoming": e.is_upcoming,
            "tags": [{"name": t.name, "color": t.color} for t in e.tags],
            "url": f"/events/{e.id}",
        })

    # Hotels
    hotels_q = Hotel.query.filter(Hotel.latitude.isnot(None), Hotel.longitude.isnot(None))
    if event_id:
        hotels_q = hotels_q.filter(Hotel.event_id == event_id)
    hotels = []
    for h in hotels_q.all():
        hotels.append({
            "type": "hotel",
            "id": h.id,
            "name": h.name,
            "city": h.city,
            "country": h.country,
            "rating": h.rating,
            "latitude": h.latitude,
            "longitude": h.longitude,
            "event_id": h.event_id,
            "url": f"/hotels/{h.id}",
        })

    # Restaurants
    restaurants_q = Restaurant.query.filter(Restaurant.latitude.isnot(None), Restaurant.longitude.isnot(None))
    if event_id:
        restaurants_q = restaurants_q.filter(Restaurant.event_id == event_id)
    restaurants = []
    for r in restaurants_q.all():
        restaurants.append({
            "type": "restaurant",
            "id": r.id,
            "name": r.name,
            "city": r.city,
            "country": r.country,
            "cuisine": r.cuisine,
            "rating": r.rating,
            "latitude": r.latitude,
            "longitude": r.longitude,
            "event_id": r.event_id,
            "url": f"/restaurants/{r.id}",
        })

    return {"events": events, "hotels": hotels, "restaurants": restaurants}


# ─── Submissions ─────────────────────────────────────────────────────

def get_user_submissions(user_id, status=None):
    query = Submission.query.filter_by(user_id=user_id)
    if status:
        query = query.filter_by(status=status)
    return query.order_by(Submission.created_at.desc()).all()

def get_submission(sub_id):
    return db.session.get(Submission, sub_id)

def create_submission(data, user_id):
    sub = Submission(
        user_id=user_id,
        event_id=data['event_id'],
        title=data['title'],
        abstract=data.get('abstract'),
        status=data.get('status', 'draft'),
        submitted_date=_parse_date(data.get('submitted_date'))
    )
    db.session.add(sub)
    db.session.commit()
    return sub

def edit_submission(sub_id, data):
    sub = db.session.get(Submission, sub_id)
    if not sub:
        return None
    for field in ['title', 'abstract', 'status']:
        if field in data and data[field] is not None:
            setattr(sub, field, data[field])
    if 'submitted_date' in data:
        sub.submitted_date = _parse_date(data['submitted_date'])
    db.session.commit()
    return sub

def delete_submission(sub_id):
    sub = db.session.get(Submission, sub_id)
    if sub:
        db.session.delete(sub)
        db.session.commit()
        return True
    return False


# ─── User Events (Attendance) ───────────────────────────────────────

def get_user_events(user_id, status=None):
    query = UserEvent.query.filter_by(user_id=user_id)
    if status:
        query = query.filter_by(status=status)
    return query.all()

def register_user_event(user_id, event_id, status='registered'):
    existing = UserEvent.query.filter_by(user_id=user_id, event_id=event_id).first()
    if existing:
        existing.status = status
        db.session.commit()
        return existing
    ue = UserEvent(user_id=user_id, event_id=event_id, status=status)
    db.session.add(ue)
    db.session.commit()
    return ue

def unregister_user_event(user_id, event_id):
    ue = UserEvent.query.filter_by(user_id=user_id, event_id=event_id).first()
    if ue:
        db.session.delete(ue)
        db.session.commit()
        return True
    return False


# ─── Travel Documents ───────────────────────────────────────────────

def get_user_travel_docs(user_id, event_id=None):
    query = TravelDocument.query.filter_by(user_id=user_id)
    if event_id:
        query = query.filter_by(event_id=event_id)
    return query.order_by(TravelDocument.created_at.desc()).all()

def get_travel_doc(doc_id):
    return db.session.get(TravelDocument, doc_id)

def create_travel_doc(data, user_id):
    doc = TravelDocument(
        user_id=user_id,
        event_id=data.get('event_id'),
        title=data['title'],
        doc_type=data.get('doc_type', 'custom'),
        content=data.get('content'),
        file_path=data.get('file_path'),
        valid_from=_parse_date(data.get('valid_from')),
        valid_to=_parse_date(data.get('valid_to'))
    )
    db.session.add(doc)
    db.session.commit()
    return doc

def edit_travel_doc(doc_id, data):
    doc = db.session.get(TravelDocument, doc_id)
    if not doc:
        return None
    for field in ['title', 'doc_type', 'content', 'file_path']:
        if field in data and data[field] is not None:
            setattr(doc, field, data[field])
    for field in ['valid_from', 'valid_to']:
        if field in data:
            setattr(doc, field, _parse_date(data[field]))
    db.session.commit()
    return doc

def delete_travel_doc(doc_id):
    doc = db.session.get(TravelDocument, doc_id)
    if doc:
        db.session.delete(doc)
        db.session.commit()
        return True
    return False


# ─── Teams ───────────────────────────────────────────────────────────

def get_all_teams():
    return Team.query.order_by(Team.name).all()

def get_team(team_id):
    return db.session.get(Team, team_id)

def get_team_events(team_id):
    team = db.session.get(Team, team_id)
    if not team:
        return []
    member_ids = [m.id for m in team.members]
    return UserEvent.query.filter(UserEvent.user_id.in_(member_ids)).all()


# ─── Stats ───────────────────────────────────────────────────────────

def get_stats(user_id=None):
    stats = {}

    if user_id:
        user_events = UserEvent.query.filter_by(user_id=user_id).all()
        attended = [ue for ue in user_events if ue.event and ue.event.is_past]
        upcoming = [ue for ue in user_events if ue.event and ue.event.is_upcoming]

        countries = set()
        events_by_year = {}
        for ue in user_events:
            ev = ue.event
            if ev and ev.country:
                countries.add(ev.country)
            if ev and ev.start_date:
                y = ev.start_date.year
                events_by_year[y] = events_by_year.get(y, 0) + 1

        user = db.session.get(User, user_id)
        stats['countries_visited'] = sorted(list(countries))
        stats['total_countries'] = len(countries)
        stats['events_attended'] = len(attended)
        stats['events_upcoming'] = len(upcoming)
        stats['events_by_year'] = events_by_year
        stats['days_on_travel'] = user.days_on_travel() if user else 0
        stats['submissions'] = Submission.query.filter_by(user_id=user_id).count()
        stats['submissions_accepted'] = Submission.query.filter_by(user_id=user_id, status='accepted').count()

    # Global leaderboard
    all_users = User.query.all()
    leaderboard = []
    for u in all_users:
        count = UserEvent.query.filter_by(user_id=u.id).count()
        if count > 0:
            leaderboard.append({
                'user_id': u.id,
                'username': u.username(),
                'event_count': count,
                'days_on_travel': u.days_on_travel()
            })
    leaderboard.sort(key=lambda x: x['event_count'], reverse=True)
    stats['leaderboard'] = leaderboard

    # Global events by year
    all_events = Event.query.filter(Event.start_date.isnot(None)).all()
    global_by_year = {}
    for ev in all_events:
        y = ev.start_date.year
        global_by_year[y] = global_by_year.get(y, 0) + 1
    stats['global_events_by_year'] = global_by_year

    return stats


# ─── Helpers ─────────────────────────────────────────────────────────

def _parse_date(value):
    if not value:
        return None
    if isinstance(value, (date, datetime)):
        return value if isinstance(value, date) else value.date()
    try:
        return datetime.strptime(str(value), '%Y-%m-%d').date()
    except ValueError:
        return None


# ─── Editions ────────────────────────────────────────────────────────

def get_all_editions(event_id):
    """Return all events in the same edition chain, sorted by start_date asc."""
    event = db.session.get(Event, event_id)
    if not event:
        return []

    # Walk up to the root of the chain
    visited = set()
    root = event
    while root.previous_edition_id and root.previous_edition_id not in visited:
        visited.add(root.id)
        root = root.previous_edition
        if root.id in visited:
            break  # cycle guard

    # BFS down from root collecting all editions
    all_editions = []
    queue = [root]
    seen = set()
    while queue:
        current = queue.pop(0)
        if current.id in seen:
            continue
        seen.add(current.id)
        all_editions.append(current)
        for next_ev in current.next_editions.order_by(Event.start_date.asc()):
            if next_ev.id not in seen:
                queue.append(next_ev)

    # Sort by start_date, None dates last
    all_editions.sort(key=lambda e: (e.start_date is None, e.start_date or date.max))
    return all_editions

