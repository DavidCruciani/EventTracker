from datetime import datetime, date

from .. import db, login_manager
from werkzeug.security import check_password_hash, generate_password_hash
from flask_login import UserMixin, AnonymousUserMixin

@login_manager.user_loader
def load_user(user_id):
    return db.session.get(User, int(user_id))


# ─── Association Tables ─────────────────────────────────────────────

event_tags = db.Table('event_tags',
    db.Column('event_id', db.Integer, db.ForeignKey('event.id', ondelete='CASCADE'), primary_key=True),
    db.Column('tag_id', db.Integer, db.ForeignKey('tag.id', ondelete='CASCADE'), primary_key=True)
)


# ─── Team ────────────────────────────────────────────────────────────

class Team(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.String(128), unique=True, index=True)
    description = db.Column(db.Text, nullable=True)
    members = db.relationship('User', backref='team', lazy=True)

    def to_json(self):
        return {"id": self.id, "name": self.name, "description": self.description}


# ─── User ────────────────────────────────────────────────────────────

class User(UserMixin, db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    first_name = db.Column(db.String(64), index=True)
    last_name = db.Column(db.String(64), index=True)
    nickname = db.Column(db.String(64), nullable=True)
    email = db.Column(db.String(64), unique=True, index=True)
    admin = db.Column(db.Boolean, default=False, nullable=False)
    team_id = db.Column(db.Integer, db.ForeignKey('team.id'), nullable=True)
    password_hash = db.Column(db.String(128))
    api_key = db.Column(db.String(60), index=True)

    # Relationships
    research_worker = db.relationship("ResearchWorker", uselist=False, cascade="all, delete-orphan")
    events_created = db.relationship('Event', backref='creator', lazy=True, foreign_keys='Event.created_by')
    submissions = db.relationship('Submission', backref='user', lazy=True)
    attendances = db.relationship('UserEvent', backref='user', lazy=True)
    travel_documents = db.relationship('TravelDocument', backref='user', lazy=True)

    def is_admin(self):
        return bool(self.admin)

    def username(self):
        if self.nickname:
            return self.nickname
        return f"{self.first_name} {self.last_name}"

    @property
    def password(self):
        raise AttributeError('`password` is not a readable attribute')

    @password.setter
    def password(self, password):
        self.password_hash = generate_password_hash(password)

    def verify_password(self, password):
        return check_password_hash(self.password_hash, password)

    def days_on_travel(self, year=None):
        if year is None:
            year = date.today().year
        total = 0
        for att in self.attendances:
            ev = att.event
            if ev.start_date and ev.end_date and ev.start_date.year == year:
                total += (ev.end_date - ev.start_date).days + 1
            elif ev.start_date and ev.start_date.year == year:
                total += 1
        return total

    def to_json(self):
        return {
            "id": self.id,
            "first_name": self.first_name,
            "last_name": self.last_name,
            "nickname": self.nickname,
            "email": self.email,
            "admin": self.admin,
            "team_id": self.team_id
        }


class ResearchWorker(db.Model):
    user_id = db.Column(db.Integer, db.ForeignKey("user.id", ondelete="CASCADE"), primary_key=True)
    port = db.Column(db.Integer, unique=True, nullable=False)
    token = db.Column(db.String(44), nullable=False)


class AnonymousUser(AnonymousUserMixin):
    def is_admin(self):
        return False

login_manager.anonymous_user = AnonymousUser


# ─── Tag ─────────────────────────────────────────────────────────────

class Tag(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.String(64), unique=True, index=True)
    color = db.Column(db.String(7), default='#0d6efd')  # hex color

    def to_json(self):
        return {"id": self.id, "name": self.name, "color": self.color}


# ─── Event ───────────────────────────────────────────────────────────

class Event(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.String(256), index=True)
    description = db.Column(db.Text, nullable=True)
    address = db.Column(db.String(512), nullable=True)
    city = db.Column(db.String(128), nullable=True)
    country = db.Column(db.String(128), nullable=True)
    start_date = db.Column(db.Date, nullable=True)
    end_date = db.Column(db.Date, nullable=True)
    website = db.Column(db.String(512), nullable=True)
    rating = db.Column(db.Integer, nullable=True)  # 1-5
    latitude = db.Column(db.Float, nullable=True)
    longitude = db.Column(db.Float, nullable=True)
    cfp_url = db.Column(db.String(512), nullable=True)
    cfp_deadline = db.Column(db.Date, nullable=True)
    cfp_reminder_date = db.Column(db.Date, nullable=True)
    previous_edition_id = db.Column(db.Integer, db.ForeignKey('event.id'), nullable=True)
    created_by = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    tags = db.relationship('Tag', secondary=event_tags, backref=db.backref('events', lazy='dynamic'))
    submissions = db.relationship('Submission', backref='event', lazy=True, cascade='all, delete-orphan')
    attendees = db.relationship('UserEvent', backref='event', lazy=True, cascade='all, delete-orphan')
    hotels = db.relationship('Hotel', backref='event', lazy=True, cascade='all, delete-orphan')
    restaurants = db.relationship('Restaurant', backref='event', lazy=True, cascade='all, delete-orphan')
    travel_documents = db.relationship('TravelDocument', backref='event', lazy=True, cascade='all, delete-orphan')
    previous_edition = db.relationship('Event', foreign_keys=[previous_edition_id],
                                       backref=db.backref('next_editions', lazy='dynamic'),
                                       remote_side='Event.id')

    @property
    def is_upcoming(self):
        if self.start_date:
            return self.start_date >= date.today()
        return False

    @property
    def is_past(self):
        if self.end_date:
            return self.end_date < date.today()
        if self.start_date:
            return self.start_date < date.today()
        return False

    @property
    def cfp_is_open(self):
        if self.cfp_deadline:
            return self.cfp_deadline >= date.today()
        return False

    def to_json(self):
        return {
            "id": self.id,
            "name": self.name,
            "description": self.description,
            "address": self.address,
            "city": self.city,
            "country": self.country,
            "start_date": self.start_date.isoformat() if self.start_date else None,
            "end_date": self.end_date.isoformat() if self.end_date else None,
            "website": self.website,
            "rating": self.rating,
            "cfp_url": self.cfp_url,
            "cfp_deadline": self.cfp_deadline.isoformat() if self.cfp_deadline else None,
            "cfp_reminder_date": self.cfp_reminder_date.isoformat() if self.cfp_reminder_date else None,
            "tags": [t.to_json() for t in self.tags],
            "created_by": self.created_by,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "is_upcoming": self.is_upcoming,
            "cfp_is_open": self.cfp_is_open
        }

    def to_calendar_json(self):
        color = self.tags[0].color if self.tags else '#0d6efd'
        return {
            "id": self.id,
            "title": self.name,
            "start": self.start_date.isoformat() if self.start_date else None,
            "end": self.end_date.isoformat() if self.end_date else None,
            "color": color,
            "url": f"/events/{self.id}",
            "extendedProps": {
                "city": self.city,
                "country": self.country,
                "tags": [t.name for t in self.tags]
            }
        }



# ─── Submission ──────────────────────────────────────────────────────

class Submission(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    event_id = db.Column(db.Integer, db.ForeignKey('event.id'), nullable=False)
    title = db.Column(db.String(256))
    abstract = db.Column(db.Text, nullable=True)
    status = db.Column(db.String(20), default='draft')  # draft/submitted/accepted/rejected/waitlisted
    submitted_date = db.Column(db.Date, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_json(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "event_id": self.event_id,
            "event_name": self.event.name if self.event else None,
            "title": self.title,
            "abstract": self.abstract,
            "status": self.status,
            "submitted_date": self.submitted_date.isoformat() if self.submitted_date else None,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }


# ─── User Event (Attendance) ────────────────────────────────────────

class UserEvent(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    event_id = db.Column(db.Integer, db.ForeignKey('event.id'), nullable=False)
    status = db.Column(db.String(20), default='registered')  # registered/attending/attended/cancelled

    __table_args__ = (db.UniqueConstraint('user_id', 'event_id', name='uq_user_event'),)

    def to_json(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "event_id": self.event_id,
            "event_name": self.event.name if self.event else None,
            "status": self.status,
            "event": self.event.to_json() if self.event else None
        }


# ─── Hotel ───────────────────────────────────────────────────────────

class Hotel(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.String(256))
    address = db.Column(db.String(512), nullable=True)
    city = db.Column(db.String(128), nullable=True)
    country = db.Column(db.String(128), nullable=True)
    website = db.Column(db.String(512), nullable=True)
    phone = db.Column(db.String(32), nullable=True)
    rating = db.Column(db.Integer, nullable=True)
    notes = db.Column(db.Text, nullable=True)
    latitude = db.Column(db.Float, nullable=True)
    longitude = db.Column(db.Float, nullable=True)
    event_id = db.Column(db.Integer, db.ForeignKey('event.id'), nullable=True)
    added_by = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=True)

    def to_json(self):
        return {
            "id": self.id, "name": self.name, "address": self.address,
            "city": self.city, "country": self.country,
            "website": self.website, "phone": self.phone,
            "rating": self.rating, "notes": self.notes,
            "latitude": self.latitude, "longitude": self.longitude,
            "event_id": self.event_id
        }


# ─── Restaurant ──────────────────────────────────────────────────────

class Restaurant(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.String(256))
    address = db.Column(db.String(512), nullable=True)
    city = db.Column(db.String(128), nullable=True)
    country = db.Column(db.String(128), nullable=True)
    website = db.Column(db.String(512), nullable=True)
    phone = db.Column(db.String(32), nullable=True)
    cuisine = db.Column(db.String(128), nullable=True)
    rating = db.Column(db.Integer, nullable=True)
    notes = db.Column(db.Text, nullable=True)
    latitude = db.Column(db.Float, nullable=True)
    longitude = db.Column(db.Float, nullable=True)
    event_id = db.Column(db.Integer, db.ForeignKey('event.id'), nullable=True)
    added_by = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=True)

    def to_json(self):
        return {
            "id": self.id, "name": self.name, "address": self.address,
            "city": self.city, "country": self.country,
            "website": self.website, "phone": self.phone,
            "cuisine": self.cuisine, "rating": self.rating, "notes": self.notes,
            "latitude": self.latitude, "longitude": self.longitude,
            "event_id": self.event_id
        }


# ─── Travel Document ────────────────────────────────────────────────

class TravelDocument(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    event_id = db.Column(db.Integer, db.ForeignKey('event.id'), nullable=True)
    title = db.Column(db.String(256))
    doc_type = db.Column(db.String(32))  # visa/insurance/booking/authorization/custom
    content = db.Column(db.Text, nullable=True)
    file_path = db.Column(db.String(512), nullable=True)
    valid_from = db.Column(db.Date, nullable=True)
    valid_to = db.Column(db.Date, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_json(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "event_id": self.event_id,
            "event_name": self.event.name if self.event else None,
            "title": self.title,
            "doc_type": self.doc_type,
            "content": self.content,
            "file_path": self.file_path,
            "valid_from": self.valid_from.isoformat() if self.valid_from else None,
            "valid_to": self.valid_to.isoformat() if self.valid_to else None,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }

