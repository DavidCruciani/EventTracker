from flask_wtf import FlaskForm
from wtforms.fields import (
    StringField, TextAreaField, SubmitField, SelectField,
    SelectMultipleField, IntegerField, DateField, FloatField
)
from wtforms.validators import InputRequired, Length, Optional, NumberRange


class EventForm(FlaskForm):
    name = StringField('Event Name', validators=[InputRequired(), Length(1, 256)])
    description = TextAreaField('Description', validators=[Optional()])
    address = StringField('Address', validators=[Optional(), Length(max=512)])
    city = StringField('City', validators=[Optional(), Length(max=128)])
    country = StringField('Country', validators=[Optional(), Length(max=128)])
    start_date = DateField('Start Date', validators=[Optional()], format='%Y-%m-%d')
    end_date = DateField('End Date', validators=[Optional()], format='%Y-%m-%d')
    website = StringField('Website', validators=[Optional(), Length(max=512)])
    rating = IntegerField('Rating (1-5)', validators=[Optional(), NumberRange(min=1, max=5)])
    latitude = FloatField('Latitude', validators=[Optional()])
    longitude = FloatField('Longitude', validators=[Optional()])
    cfp_url = StringField('CFP URL', validators=[Optional(), Length(max=512)])
    cfp_deadline = DateField('CFP Deadline', validators=[Optional()], format='%Y-%m-%d')
    cfp_reminder_date = DateField('CFP Reminder', validators=[Optional()], format='%Y-%m-%d')
    tag_ids = SelectMultipleField('Tags', coerce=int, validators=[Optional()])
    previous_edition_id = SelectField('Previous Edition', coerce=int, validators=[Optional()])
    submit = SubmitField('Save Event')


class SubmissionForm(FlaskForm):
    event_id = SelectField('Event', coerce=int, validators=[InputRequired()])
    title = StringField('Title', validators=[InputRequired(), Length(1, 256)])
    abstract = TextAreaField('Abstract', validators=[Optional()])
    status = SelectField('Status', choices=[
        ('draft', 'Draft'), ('submitted', 'Submitted'),
        ('accepted', 'Accepted'), ('rejected', 'Rejected'),
        ('waitlisted', 'Waitlisted')
    ], validators=[InputRequired()])
    submitted_date = DateField('Submitted Date', validators=[Optional()], format='%Y-%m-%d')
    submit = SubmitField('Save Submission')


class TravelDocForm(FlaskForm):
    event_id = SelectField('Event', coerce=int, validators=[Optional()])
    title = StringField('Title', validators=[InputRequired(), Length(1, 256)])
    doc_type = SelectField('Document Type', choices=[
        ('visa', 'Visa'), ('insurance', 'Insurance'), ('booking', 'Booking'),
        ('authorization', 'Authorization'), ('custom', 'Custom')
    ], validators=[InputRequired()])
    content = TextAreaField('Content', validators=[Optional()])
    valid_from = DateField('Valid From', validators=[Optional()], format='%Y-%m-%d')
    valid_to = DateField('Valid To', validators=[Optional()], format='%Y-%m-%d')
    submit = SubmitField('Save Document')


class TagForm(FlaskForm):
    name = StringField('Tag Name', validators=[InputRequired(), Length(1, 64)])
    color = StringField('Color', validators=[InputRequired(), Length(7, 7)], default='#0d6efd')
    submit = SubmitField('Save Tag')


class ToolForm(FlaskForm):
    name = StringField('Tool Name', validators=[InputRequired(), Length(1, 128)])
    url = StringField('URL', validators=[Optional(), Length(max=512)])
    description = TextAreaField('Description', validators=[Optional()])
    tag_ids = SelectMultipleField('Tags', coerce=int, validators=[Optional()])
    submit = SubmitField('Save Tool')
