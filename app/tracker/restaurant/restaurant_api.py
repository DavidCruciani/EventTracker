from flask import request
from flask_restx import Resource, fields
from ...decorators import api_required
from ...utils.utils import get_user_api
from . import restaurant_core as RestaurantCore


def register_restaurant_api(ns):
    restaurant_model = ns.model('Restaurant', {
        'name': fields.String(required=True),
        'address': fields.String(), 'city': fields.String(), 'country': fields.String(),
        'website': fields.String(), 'phone': fields.String(),
        'cuisine': fields.String(), 'rating': fields.Integer(min=1, max=5),
        'notes': fields.String(), 'event_id': fields.Integer(),
    })

    @ns.route('/restaurants')
    class RestaurantListAll(Resource):
        method_decorators = [api_required]

        @ns.doc(params={
            'page': 'Page number', 'per_page': 'Items per page',
            'country': 'Filter by country', 'city': 'Filter by city',
            'cuisine': 'Filter by cuisine', 'search': 'Search by name'
        })
        def get(self):
            page = request.args.get('page', 1, type=int)
            per_page = request.args.get('per_page', 20, type=int)
            country = request.args.get('country', None)
            city = request.args.get('city', None)
            cuisine = request.args.get('cuisine', None)
            search = request.args.get('search', None)
            restaurants = RestaurantCore.get_all_restaurants(
                country=country, city=city, cuisine=cuisine, search=search,
                page=page, per_page=per_page
            )
            return {
                "restaurants": [r.to_json() for r in restaurants.items],
                "total": restaurants.total,
                "pages": restaurants.pages,
                "page": restaurants.page
            }, 200

    @ns.route('/events/<int:event_id>/restaurants')
    class RestaurantList(Resource):
        method_decorators = [api_required]

        def get(self, event_id):
            restaurants = RestaurantCore.get_event_restaurants(event_id)
            return [r.to_json() for r in restaurants], 200

        @ns.expect(restaurant_model)
        def post(self, event_id):
            user = get_user_api(request.headers.get("X-API-KEY"))
            if not request.json:
                return {"message": "No data"}, 400
            data = dict(request.json)
            data['event_id'] = event_id
            rest = RestaurantCore.create_restaurant(data, user.id if user else None)
            return {"message": "Restaurant added", "restaurant": rest.to_json()}, 201

    @ns.route('/restaurants/<int:restaurant_id>')
    class RestaurantDetail(Resource):
        method_decorators = [api_required]

        def delete(self, restaurant_id):
            if RestaurantCore.delete_restaurant(restaurant_id):
                return {"message": "Deleted"}, 200
            return {"message": "Not found"}, 404
