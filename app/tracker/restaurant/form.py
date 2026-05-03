from flask_wtf import FlaskForm
from wtforms.fields import (
    StringField, TextAreaField, SubmitField,
    IntegerField, FloatField
)
from wtforms.validators import InputRequired, Length, Optional, NumberRange


class RestaurantForm(FlaskForm):
    name = StringField('Restaurant Name', validators=[InputRequired(), Length(1, 256)])
    address = StringField('Address', validators=[Optional(), Length(max=512)])
    city = StringField('City', validators=[Optional(), Length(max=128)])
    country = StringField('Country', validators=[Optional(), Length(max=128)])
    website = StringField('Website', validators=[Optional(), Length(max=512)])
    phone = StringField('Phone', validators=[Optional(), Length(max=32)])
    cuisine = StringField('Cuisine', validators=[Optional(), Length(max=128)])
    rating = IntegerField('Rating (1-5)', validators=[Optional(), NumberRange(min=1, max=5)])
    latitude = FloatField('Latitude', validators=[Optional()])
    longitude = FloatField('Longitude', validators=[Optional()])
    notes = TextAreaField('Notes', validators=[Optional()])
    submit = SubmitField('Save Restaurant')
