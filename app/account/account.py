from ..db_class.db import User
from flask import Blueprint, render_template, redirect, url_for, request, flash
from .form import AddNewUserForm, LoginForm, EditUserForm
from flask_login import (
    current_user,
    login_required,
    login_user,
    logout_user,
)
from . import account_core as AccountModel
from ..utils.utils import form_to_dict, redirect_to_home
from ..decorators import admin_required

account_blueprint = Blueprint(
    'account',
    __name__,
    template_folder='templates',
    static_folder='static'
)

@account_blueprint.route("/")
@login_required
def index():
    return render_template("account/account_index.html", user=current_user)


@account_blueprint.route("/edit")
@login_required
def edit_user():
    return redirect(url_for('account.edit_user_by_id', user_id=current_user.id))

@account_blueprint.route("/users/<int:user_id>/edit", methods=['GET', 'POST'])
@login_required
def edit_user_by_id(user_id):
    """Edit a user. Accessible to the user themselves or an admin."""
    user = AccountModel.get_user(user_id)
    if not user:
        flash("User not found.", "error")
        return redirect(url_for('account.list_users'))

    if user.id != current_user.id and not current_user.is_admin():
        flash("You do not have permission to edit this user.", "error")
        return redirect(url_for('account.index'))

    form = EditUserForm(user_id=user_id)

    if form.validate_on_submit():
        form_dict = form_to_dict(form)
        # Only admins can change the admin flag, and not on their own account
        if not current_user.is_admin() or user.id == current_user.id:
            form_dict.pop('is_admin', None)
        updated, message = AccountModel.edit_user_core(form_dict, user_id)
        if updated:
            flash(message, "success")
        else:
            flash(message, "error")
        return redirect(url_for('account.list_users') if current_user.is_admin() and user.id != current_user.id else url_for('account.index'))
    else:
        form.first_name.data = user.first_name
        form.last_name.data = user.last_name
        form.nickname.data = user.nickname
        form.email.data = user.email
        form.is_admin.data = user.admin

    return render_template("account/edit_user.html", form=form, user=user)

@account_blueprint.route("/register", methods=['GET', 'POST'])
@login_required
@admin_required
def create_user():
    """Create a new user (admin only)"""
    form = AddNewUserForm()
    if form.validate_on_submit():
        form_dict = form_to_dict(form)
        user, message = AccountModel.create_user_core(form_dict)
        if user:
            flash(message, "success")
            return redirect(url_for('account.list_users'))
        else:
            flash(message, "error")
    return render_template("account/create_user.html", form=form)

@account_blueprint.route('/login', methods=['GET', 'POST'])
def login():
    """Log in an existing user."""
    form = LoginForm()
    if form.validate_on_submit():
        user = User.query.filter_by(email=form.email.data).first()
        if user is not None and user.password_hash is not None and \
                user.verify_password(form.password.data):
            login_user(user, form.remember_me.data)
            flash('You are now logged in. Welcome back!', 'success')
            return redirect_to_home()
        else:
            flash('Invalid email or password.', 'error')
    return render_template('account/login.html', form=form)

@account_blueprint.route('/logout')
@login_required
def logout():
    logout_user()
    flash('You have been logged out.', 'info')
    return redirect_to_home()


@account_blueprint.route('/users')
@login_required
def list_users():
    """List all users"""
    users = AccountModel.get_all_users()
    return render_template("account/users.html", users=users)


@account_blueprint.route('/users/<int:user_id>/delete', methods=['POST'])
@login_required
@admin_required
def delete_user(user_id):
    """Delete a user (admin only)"""
    success, message = AccountModel.delete_user_core(user_id, current_user.id)
    if success:
        flash(message, "success")
    else:
        flash(message, "error")
    return redirect(url_for('account.list_users'))

