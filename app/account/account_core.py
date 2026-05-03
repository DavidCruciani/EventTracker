from app.utils.utils import generate_api_key

from .. import db
from ..db_class.db import User

def get_user(id):
    """Return the user"""
    return User.query.get(id)

def get_all_users():
    """Return all users ordered by last name"""
    return User.query.order_by(User.last_name, User.first_name).all()

def delete_user_core(user_id, current_user_id) -> tuple[bool, str]:
    """Delete a user from the DB"""
    if user_id == current_user_id:
        return False, "You cannot delete your own account."
    user = get_user(user_id)
    if not user:
        return False, "User not found."
    try:
        db.session.delete(user)
        db.session.commit()
        return True, f"User '{user.username()}' deleted successfully."
    except Exception:
        db.session.rollback()
        return False, "Error deleting user."

def edit_user_core(form_dict, user_id) -> tuple[object, str]:
    """Edit any user. Pass is_admin in form_dict only when an admin is changing it."""
    try:
        user = get_user(user_id)
        if not user:
            return None, "User not found."
        user.first_name = form_dict["first_name"]
        user.last_name = form_dict["last_name"]
        user.email = form_dict["email"]
        if "nickname" in form_dict:
            user.nickname = form_dict["nickname"]
        if form_dict.get("password"):
            user.password = form_dict["password"]
        if "is_admin" in form_dict:
            user.admin = bool(form_dict["is_admin"])
        db.session.commit()
        return user, "User updated successfully."
    except Exception:
        db.session.rollback()
        return None, "Error updating user."


def create_user_core(form_dict):
    """Create the user to the DB"""
    try:
        user = User(
            first_name=form_dict["first_name"],
            last_name=form_dict["last_name"],
            email=form_dict["email"],
            password=form_dict["password"],
            admin=bool(form_dict.get("is_admin", False)),
            api_key=generate_api_key()
        )
        db.session.add(user)
        db.session.commit()
        return user, "User created successfully."
    except Exception:
        db.session.rollback()
        return None, "Error creating user."