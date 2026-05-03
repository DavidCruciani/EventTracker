from flask import Blueprint, render_template, redirect, url_for, request, flash
from flask_login import current_user, login_required
from ...db_class.db import Event
from ...utils.utils import form_to_dict
from . import hotel_core as HotelCore
from .form import HotelForm

hotel_blueprint = Blueprint('hotel', __name__)


@hotel_blueprint.route("/hotels")
@login_required
def hotels():
    page = request.args.get('page', 1, type=int)
    country = request.args.get('country', None)
    city = request.args.get('city', None)
    search = request.args.get('search', None)
    hotels_paginated = HotelCore.get_all_hotels(
        country=country, city=city, search=search, page=page
    )
    locations = HotelCore.get_hotel_locations()
    return render_template("tracker/hotel/hotels.html", hotels=hotels_paginated,
                           locations=locations, current_country=country,
                           current_city=city, search=search)


@hotel_blueprint.route("/hotels/add", methods=['GET', 'POST'])
@login_required
def add_hotel_standalone():
    form = HotelForm()
    events_list = Event.query.order_by(Event.start_date.desc()).all()
    if form.validate_on_submit():
        data = form_to_dict(form)
        event_id = request.form.get('event_id', 0, type=int)
        data['event_id'] = event_id if event_id else None
        HotelCore.create_hotel(data, current_user.id)
        flash("Hotel added", "success")
        if event_id:
            return redirect(url_for('tracker.event_detail', event_id=event_id))
        return redirect(url_for('hotel.hotels'))
    return render_template("tracker/hotel/hotel_form.html", form=form,
                           title="Add Hotel", event=None, events_list=events_list)


@hotel_blueprint.route("/events/<int:event_id>/hotels/add", methods=['GET', 'POST'])
@login_required
def add_hotel(event_id):
    from .. import tracker_core as TrackerCore
    event = TrackerCore.get_event(event_id)
    if not event:
        flash("Event not found", "error")
        return redirect(url_for('tracker.events'))
    form = HotelForm()
    if form.validate_on_submit():
        data = form_to_dict(form)
        data['event_id'] = event_id
        HotelCore.create_hotel(data, current_user.id)
        flash("Hotel added", "success")
        return redirect(url_for('tracker.event_detail', event_id=event_id))
    if request.method == 'GET':
        form.city.data = event.city
        form.country.data = event.country
    return render_template("tracker/hotel/hotel_form.html", form=form,
                           title="Add Hotel", event=event, events_list=None)


@hotel_blueprint.route("/hotels/<int:hotel_id>/edit", methods=['GET', 'POST'])
@login_required
def edit_hotel(hotel_id):
    from ... import db
    from ...db_class.db import Hotel
    hotel = db.session.get(Hotel, hotel_id)
    if not hotel:
        flash("Hotel not found", "error")
        return redirect(url_for('hotel.hotels'))
    form = HotelForm(obj=hotel)
    events_list = Event.query.order_by(Event.start_date.desc()).all()
    if form.validate_on_submit():
        data = form_to_dict(form)
        event_id = request.form.get('event_id', 0, type=int)
        data['event_id'] = event_id if event_id else None
        HotelCore.update_hotel(hotel_id, data, current_user.id)
        flash("Hotel updated", "success")
        if data['event_id']:
            return redirect(url_for('tracker.event_detail', event_id=data['event_id']))
        return redirect(url_for('hotel.hotels'))
    return render_template("tracker/hotel/hotel_form.html", form=form,
                           title="Edit Hotel", hotel=hotel, event=None,
                           events_list=events_list)


@hotel_blueprint.route("/hotels/<int:hotel_id>/delete", methods=['POST'])
@login_required
def delete_hotel(hotel_id):
    from ... import db
    from ...db_class.db import Hotel
    hotel = db.session.get(Hotel, hotel_id)
    event_id = hotel.event_id if hotel else None
    HotelCore.delete_hotel(hotel_id, current_user.id)
    flash("Hotel deleted", "success")
    if event_id:
        return redirect(url_for('tracker.event_detail', event_id=event_id))
    return redirect(url_for('hotel.hotels'))
