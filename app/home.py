from flask import Blueprint, render_template
from flask_login import current_user, login_required

home_blueprint = Blueprint(
    'home',
    __name__,
    template_folder='templates',
    static_folder='static'
)

@home_blueprint.route("/")
def home():
    if current_user.is_authenticated:
        return render_template("home.html")
    return render_template("landing.html")