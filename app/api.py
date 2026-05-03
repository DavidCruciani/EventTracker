import os
from flask import Blueprint
from flask_restx import Api

api_blueprint = Blueprint(
    "api", __name__, url_prefix="/api"
)

authorizations = {
    "apikey": {
        "type": "apiKey",
        "in": "header",
        "name": "X-API-KEY",
    }
}

def version():
    with open(os.path.join(os.getcwd(),"version")) as read_version:
        loc = read_version.readlines()
    return loc[0].rstrip()


api = Api(api_blueprint,
    title='EventTracker API', 
    description='API to manage events, conferences, trainings and travel.',
    version=version(), 
    doc='/',
    security="apikey",
    authorizations=authorizations
)

from .account.account_api import account_ns
from .tracker.tracker_api import tracker_ns

api.add_namespace(account_ns, path="/account")
api.add_namespace(tracker_ns, path="/tracker")




