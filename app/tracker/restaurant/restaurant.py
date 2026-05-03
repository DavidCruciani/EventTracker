from flask import Blueprint, render_template, redirect, url_for, request, flash
from flask_login import current_user, login_required
from ...db_class.db import Event
from ...utils.utils import form_to_dict
from . import restaurant_core as RestaurantCore
from .form import RestaurantForm

restaurant_blueprint = Blueprint('restaurant', __name__)


@restaurant_blueprint.route("/restaurants")
@login_required
def restaurants():
    page = request.args.get('page', 1, type=int)
    country = request.args.get('country', None)
    city = request.args.get('city', None)
    cuisine = request.args.get('cuisine', None)
    search = request.args.get('search', None)
    restaurants_paginated = RestaurantCore.get_all_restaurants(
        country=country, city=city, cuisine=cuisine, search=search, page=page
    )
    locations = RestaurantCore.get_restaurant_locations()
    cuisines = RestaurantCore.get_restaurant_cuisines()
    return render_template("tracker/restaurant/restaurants.html",
                           restaurants=restaurants_paginated,
                           locations=locations, cuisines=cuisines,
                           current_country=country, current_city=city,
                           current_cuisine=cuisine, search=search)


@restaurant_blueprint.route("/restaurants/add", methods=['GET', 'POST'])
@login_required
def add_restaurant_standalone():
    form = RestaurantForm()
    events_list = Event.query.order_by(Event.start_date.desc()).all()
    if form.validate_on_submit():
        data = form_to_dict(form)
        event_id = request.form.get('event_id', 0, type=int)
        data['event_id'] = event_id if event_id else None
        RestaurantCore.create_restaurant(data, current_user.id)
        flash("Restaurant added", "success")
        if event_id:
            return redirect(url_for('tracker.event_detail', event_id=event_id))
        return redirect(url_for('restaurant.restaurants'))
    return render_template("tracker/restaurant/restaurant_form.html", form=form,
                           title="Add Restaurant", event=None, events_list=events_list)


@restaurant_blueprint.route("/events/<int:event_id>/restaurants/add", methods=['GET', 'POST'])
@login_required
def add_restaurant(event_id):
    from .. import tracker_core as TrackerCore
    event = TrackerCore.get_event(event_id)
    if not event:
        flash("Event not found", "error")
        return redirect(url_for('tracker.events'))
    form = RestaurantForm()
    if form.validate_on_submit():
        data = form_to_dict(form)
        data['event_id'] = event_id
        RestaurantCore.create_restaurant(data, current_user.id)
        flash("Restaurant added", "success")
        return redirect(url_for('tracker.event_detail', event_id=event_id))
    if request.method == 'GET':
        form.city.data = event.city
        form.country.data = event.country
    return render_template("tracker/restaurant/restaurant_form.html", form=form,
                           title="Add Restaurant", event=event, events_list=None)


@restaurant_blueprint.route("/restaurants/<int:restaurant_id>/edit", methods=['GET', 'POST'])
@login_required
def edit_restaurant(restaurant_id):
    from ... import db
    from ...db_class.db import Restaurant
    restaurant = db.session.get(Restaurant, restaurant_id)
    if not restaurant:
        flash("Restaurant not found", "error")
        return redirect(url_for('restaurant.restaurants'))
    form = RestaurantForm(obj=restaurant)
    events_list = Event.query.order_by(Event.start_date.desc()).all()
    if form.validate_on_submit():
        data = form_to_dict(form)
        event_id = request.form.get('event_id', 0, type=int)
        data['event_id'] = event_id if event_id else None
        RestaurantCore.update_restaurant(restaurant_id, data, current_user.id)
        flash("Restaurant updated", "success")
        if data['event_id']:
            return redirect(url_for('tracker.event_detail', event_id=data['event_id']))
        return redirect(url_for('restaurant.restaurants'))
    return render_template("tracker/restaurant/restaurant_form.html", form=form,
                           title="Edit Restaurant", restaurant=restaurant, event=None,
                           events_list=events_list)


@restaurant_blueprint.route("/restaurants/<int:restaurant_id>/delete", methods=['POST'])
@login_required
def delete_restaurant(restaurant_id):
    from ... import db
    from ...db_class.db import Restaurant
    restaurant = db.session.get(Restaurant, restaurant_id)
    event_id = restaurant.event_id if restaurant else None
    RestaurantCore.delete_restaurant(restaurant_id, current_user.id)
    flash("Restaurant deleted", "success")
    if event_id:
        return redirect(url_for('tracker.event_detail', event_id=event_id))
    return redirect(url_for('restaurant.restaurants'))
