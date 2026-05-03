from ... import db
from ...db_class.db import Restaurant


def get_all_restaurants(country=None, city=None, cuisine=None, search=None, page=1, per_page=20):
    query = Restaurant.query
    if country:
        query = query.filter(Restaurant.country.ilike(country))
    if city:
        query = query.filter(Restaurant.city.ilike(city))
    if cuisine:
        query = query.filter(Restaurant.cuisine.ilike(cuisine))
    if search:
        query = query.filter(Restaurant.name.ilike(f'%{search}%'))
    return query.order_by(Restaurant.rating.desc().nullslast(), Restaurant.name).paginate(page=page, per_page=per_page)


def get_restaurant_locations():
    rows = db.session.query(Restaurant.country, Restaurant.city).filter(
        Restaurant.country.isnot(None)
    ).distinct().order_by(Restaurant.country, Restaurant.city).all()
    locations = {}
    for country, city in rows:
        if country:
            locations.setdefault(country, [])
            if city and city not in locations[country]:
                locations[country].append(city)
    return locations


def get_restaurant_cuisines():
    rows = db.session.query(Restaurant.cuisine).filter(
        Restaurant.cuisine.isnot(None), Restaurant.cuisine != ''
    ).distinct().order_by(Restaurant.cuisine).all()
    return [r[0] for r in rows]


def get_event_restaurants(event_id):
    return Restaurant.query.filter_by(event_id=event_id).order_by(Restaurant.rating.desc().nullslast()).all()


def create_restaurant(data, user_id=None):
    restaurant = Restaurant(
        name=data['name'],
        address=data.get('address'),
        city=data.get('city'),
        country=data.get('country'),
        website=data.get('website'),
        phone=data.get('phone'),
        cuisine=data.get('cuisine'),
        rating=data.get('rating'),
        notes=data.get('notes'),
        latitude=data.get('latitude') or None,
        longitude=data.get('longitude') or None,
        event_id=data.get('event_id'),
        added_by=user_id
    )
    db.session.add(restaurant)
    db.session.commit()
    return restaurant


def update_restaurant(restaurant_id, data, user_id=None):
    restaurant = db.session.get(Restaurant, restaurant_id)
    if restaurant:
        restaurant.name = data['name']
        restaurant.address = data.get('address')
        restaurant.city = data.get('city')
        restaurant.country = data.get('country')
        restaurant.website = data.get('website')
        restaurant.phone = data.get('phone')
        restaurant.cuisine = data.get('cuisine')
        restaurant.rating = data.get('rating')
        restaurant.notes = data.get('notes')
        restaurant.latitude = data.get('latitude') or None
        restaurant.longitude = data.get('longitude') or None
        restaurant.event_id = data.get('event_id')
        db.session.commit()
        return restaurant
    return None


def delete_restaurant(restaurant_id, user_id=None):
    restaurant = db.session.get(Restaurant, restaurant_id)
    if restaurant:
        db.session.delete(restaurant)
        db.session.commit()
        return True
    return False
