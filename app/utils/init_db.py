from ..db_class.db import User, Tag, db
from .utils import generate_api_key

def create_default_tags():
    tags = [
        Tag(name="Conference", color="#0d6efd"),
        Tag(name="Training", color="#198754"),
        Tag(name="Event", color="#6f42c1"),
        Tag(name="Meetup", color="#fd7e14"),
        Tag(name="Workshop", color="#20c997"),
        Tag(name="Hackathon", color="#dc3545"),
    ]
    db.session.add_all(tags)
    db.session.commit()
    return tags


############
############

def create_admin():
    # Tags and tools
    create_default_tags()

    # Admin user
    user = User(
        first_name="admin",
        last_name="admin",
        email="admin@admin.admin",
        password="admin",
        admin=True,
        api_key=generate_api_key()
    )
    db.session.add(user)
    db.session.commit()


def create_user_test():
    # Tags
    create_default_tags()

    # Admin user
    user = User(
        first_name="admin",
        last_name="admin",
        email="admin@admin.admin",
        password="admin",
        admin=True,
        api_key="admin_api_key"
    )
    db.session.add(user)
    db.session.commit()

    user = User(
        first_name="editor",
        last_name="editor",
        email="editor@editor.editor",
        password="editor",
        admin=False,
        api_key="editor_api_key"
    )
    db.session.add(user)
    db.session.commit()

