from flask import url_for
from flask_wtf import FlaskForm
from wtforms import ValidationError
from wtforms.fields import (
    BooleanField,
    PasswordField,
    StringField,
    SubmitField,
    EmailField
)
from wtforms.validators import Email, InputRequired, Length, Regexp, Optional
from ..db_class.db import User


class LoginForm(FlaskForm):
    """Log in form"""
    email = EmailField('Email', validators=[InputRequired(), Length(1, 64), Email()])
    password = PasswordField('Password', validators=[InputRequired()])
    remember_me = BooleanField('Keep me logged in')
    submit = SubmitField('Log in')


class EditUserForm(FlaskForm):
    """Edit any user — admin checkbox only shown to admins in the template"""
    first_name = StringField('First name', validators=[InputRequired(), Length(1, 64)])
    last_name = StringField('Last name', validators=[InputRequired(), Length(1, 64)])
    nickname = StringField('Nickname', validators=[Optional(), Length(max=64)])
    email = EmailField('Email', validators=[InputRequired(), Length(1, 64), Email()])
    is_admin = BooleanField('Admin')
    password = PasswordField(
        'New Password',
        validators=[
            Optional(),
            Length(min=8, max=64, message="Password must be between 8 and 64 characters."),
            Regexp(r'.*[A-Z].*', message="Password must contain at least one uppercase letter."),
            Regexp(r'.*[a-z].*', message="Password must contain at least one lowercase letter."),
            Regexp(r'.*\d.*', message="Password must contain at least one digit.")
        ]
    )
    submit = SubmitField('Save')

    def __init__(self, user_id=None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._user_id = user_id

    def validate_email(self, field):
        existing = User.query.filter_by(email=field.data).first()
        if existing and existing.id != self._user_id:
            raise ValidationError('Email already in use by another account.')


class AddNewUserForm(FlaskForm):
    """Creation form to create a user"""
    first_name = StringField('First name', validators=[InputRequired()])
    last_name = StringField('Last name', validators=[InputRequired()])
    email = StringField('Email', validators=[InputRequired(), Email(message="Please enter a valid email address.")])
    is_admin = BooleanField('Admin')

    password = PasswordField(
        'Password',
        validators=[
            InputRequired(),
            Length(min=8, max=64, message="Password must be between 8 and 64 characters."),
            Regexp(r'.*[A-Z].*', message="Password must contain at least one uppercase letter."),
            Regexp(r'.*[a-z].*', message="Password must contain at least one lowercase letter."),
            Regexp(r'.*\d.*', message="Password must contain at least one digit.")
        ]
    )
    
    submit = SubmitField('Register')
    def validate_email(self, field):
        if User.query.filter_by(email=field.data).first():                
            raise ValidationError(
                'Email already registered. (Did you mean to '
                '<a href="{}">log in</a> instead?)'.format(
                    url_for('account.index')
                )
            )


class AdminEditUserForm(FlaskForm):
    pass  # kept for import compatibility, use EditUserForm instead
