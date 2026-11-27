from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_wtf import CSRFProtect
from flask_migrate import Migrate
from flask_login import LoginManager
from flask_session import Session

import os


db = SQLAlchemy()
csrf = CSRFProtect()
migrate = Migrate()
login_manager = LoginManager()
sess = Session()

def create_app():
    from config import config as Config

    app = Flask(__name__)
    config_name = os.environ.get("FLASKENV")

    app.config.from_mapping(
        OLLAMA_API_KEY=os.environ.get("OLLAMA_API_KEY", ""),
        OLLAMA_BASE_URL=os.environ.get("OLLAMA_BASE_URL", "http://127.0.0.1:11434"),
        OLLAMA_MODEL=os.environ.get("OLLAMA_MODEL", "qwen3.8:27b"),
    )
    app.config.from_object(Config[config_name])

    Config[config_name].init_app(app)

    db.init_app(app)
    csrf.init_app(app)
    migrate.init_app(app, db, render_as_batch=True)
    login_manager.login_view = "account.login"
    login_manager.init_app(app)
    app.config["SESSION_SQLALCHEMY"] = db
    sess.init_app(app)

    from .home import home_blueprint
    from .account.account import account_blueprint
    from .tracker.tracker import tracker_blueprint
    from .tracker.hotel.hotel import hotel_blueprint
    from .tracker.restaurant.restaurant import restaurant_blueprint
    app.register_blueprint(home_blueprint, url_prefix="/")
    app.register_blueprint(account_blueprint, url_prefix="/account")
    app.register_blueprint(tracker_blueprint, url_prefix="/")
    app.register_blueprint(hotel_blueprint, url_prefix="/")
    app.register_blueprint(restaurant_blueprint, url_prefix="/")

    from .api import api_blueprint
    csrf.exempt(api_blueprint)
    app.register_blueprint(api_blueprint)

    @app.cli.command("init-research-workers")
    def init_research_workers():
        """Add the personal worker table to an existing EventTracker database."""
        from .db_class.db import ResearchWorker

        ResearchWorker.__table__.create(bind=db.engine, checkfirst=True)

    return app
    
