from flask import request
from flask_restx import Resource, fields
from ...decorators import api_required
from ...utils.utils import get_user_api
from . import hotel_core as HotelCore


def register_hotel_api(ns):
    hotel_model = ns.model('Hotel', {
        'name': fields.String(required=True),
        'address': fields.String(), 'city': fields.String(), 'country': fields.String(),
        'website': fields.String(), 'phone': fields.String(),
        'rating': fields.Integer(min=1, max=5), 'notes': fields.String(),
        'event_id': fields.Integer(),
    })

    @ns.route('/hotels')
    class HotelListAll(Resource):
        method_decorators = [api_required]

        @ns.doc(params={
            'page': 'Page number', 'per_page': 'Items per page',
            'country': 'Filter by country', 'city': 'Filter by city',
            'search': 'Search by name'
        })
        def get(self):
            page = request.args.get('page', 1, type=int)
            per_page = request.args.get('per_page', 20, type=int)
            country = request.args.get('country', None)
            city = request.args.get('city', None)
            search = request.args.get('search', None)
            hotels = HotelCore.get_all_hotels(
                country=country, city=city, search=search, page=page, per_page=per_page
            )
            return {
                "hotels": [h.to_json() for h in hotels.items],
                "total": hotels.total,
                "pages": hotels.pages,
                "page": hotels.page
            }, 200

    @ns.route('/events/<int:event_id>/hotels')
    class HotelList(Resource):
        method_decorators = [api_required]

        def get(self, event_id):
            hotels = HotelCore.get_event_hotels(event_id)
            return [h.to_json() for h in hotels], 200

        @ns.expect(hotel_model)
        def post(self, event_id):
            user = get_user_api(request.headers.get("X-API-KEY"))
            if not request.json:
                return {"message": "No data"}, 400
            data = dict(request.json)
            data['event_id'] = event_id
            hotel = HotelCore.create_hotel(data, user.id if user else None)
            return {"message": "Hotel added", "hotel": hotel.to_json()}, 201

    @ns.route('/hotels/<int:hotel_id>')
    class HotelDetail(Resource):
        method_decorators = [api_required]

        def delete(self, hotel_id):
            if HotelCore.delete_hotel(hotel_id):
                return {"message": "Deleted"}, 200
            return {"message": "Not found"}, 404
