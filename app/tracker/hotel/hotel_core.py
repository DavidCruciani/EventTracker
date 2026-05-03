from ... import db
from ...db_class.db import Hotel


def get_all_hotels(country=None, city=None, search=None, page=1, per_page=20):
    query = Hotel.query
    if country:
        query = query.filter(Hotel.country.ilike(country))
    if city:
        query = query.filter(Hotel.city.ilike(city))
    if search:
        query = query.filter(Hotel.name.ilike(f'%{search}%'))
    return query.order_by(Hotel.rating.desc().nullslast(), Hotel.name).paginate(page=page, per_page=per_page)


def get_hotel_locations():
    rows = db.session.query(Hotel.country, Hotel.city).filter(
        Hotel.country.isnot(None)
    ).distinct().order_by(Hotel.country, Hotel.city).all()
    locations = {}
    for country, city in rows:
        if country:
            locations.setdefault(country, [])
            if city and city not in locations[country]:
                locations[country].append(city)
    return locations


def get_event_hotels(event_id):
    return Hotel.query.filter_by(event_id=event_id).order_by(Hotel.rating.desc().nullslast()).all()


def create_hotel(data, user_id=None):
    hotel = Hotel(
        name=data['name'],
        address=data.get('address'),
        city=data.get('city'),
        country=data.get('country'),
        website=data.get('website'),
        phone=data.get('phone'),
        rating=data.get('rating'),
        notes=data.get('notes'),
        latitude=data.get('latitude') or None,
        longitude=data.get('longitude') or None,
        event_id=data.get('event_id'),
        added_by=user_id
    )
    db.session.add(hotel)
    db.session.commit()
    return hotel


def update_hotel(hotel_id, data, user_id=None):
    hotel = db.session.get(Hotel, hotel_id)
    if hotel:
        hotel.name = data['name']
        hotel.address = data.get('address')
        hotel.city = data.get('city')
        hotel.country = data.get('country')
        hotel.website = data.get('website')
        hotel.phone = data.get('phone')
        hotel.rating = data.get('rating')
        hotel.notes = data.get('notes')
        hotel.latitude = data.get('latitude') or None
        hotel.longitude = data.get('longitude') or None
        hotel.event_id = data.get('event_id')
        db.session.commit()
        return hotel
    return None


def delete_hotel(hotel_id, user_id=None):
    hotel = db.session.get(Hotel, hotel_id)
    if hotel:
        db.session.delete(hotel)
        db.session.commit()
        return True
    return False
