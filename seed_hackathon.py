"""
Seed script: creates hackathon.lu events (3 editions), 2 hotels and 2 restaurants linked to the 2026 edition.
Run with: python seed_hackathon.py
"""
import os
from datetime import date

os.environ.setdefault('FLASKENV', 'development')

from app import create_app, db
from app.db_class.db import Event, Hotel, Restaurant, Tag

app = create_app()

with app.app_context():
    hackathon_tag = Tag.query.filter_by(name="Hackathon").first()

    # --- Past edition 2024 ---
    edition_2024 = Event(
        name="Hackathon.lu 2024",
        description="Annual hackathon held in Luxembourg City — 2024 edition.",
        address="Rockhal, 5 Avenue du Rock'n'Roll",
        city="Esch-sur-Alzette",
        country="Luxembourg",
        start_date=date(2024, 5, 10),
        end_date=date(2024, 5, 12),
        website="https://hackathon.lu",
        rating=4,
        latitude=49.498600,
        longitude=5.980600,
    )
    if hackathon_tag:
        edition_2024.tags.append(hackathon_tag)
    db.session.add(edition_2024)
    db.session.flush()

    # --- Past edition 2025 ---
    edition_2025 = Event(
        name="Hackathon.lu 2025",
        description="Annual hackathon held in Luxembourg City — 2025 edition.",
        address="Rockhal, 5 Avenue du Rock'n'Roll",
        city="Esch-sur-Alzette",
        country="Luxembourg",
        start_date=date(2025, 5, 9),
        end_date=date(2025, 5, 11),
        website="https://hackathon.lu",
        rating=5,
        latitude=49.498600,
        longitude=5.980600,
        previous_edition_id=edition_2024.id,
    )
    if hackathon_tag:
        edition_2025.tags.append(hackathon_tag)
    db.session.add(edition_2025)
    db.session.flush()

    # --- Main / upcoming 2026 edition ---
    edition_2026 = Event(
        name="Hackathon.lu 2026",
        description="Annual hackathon held in Luxembourg City — 2026 edition.",
        address="Rockhal, 5 Avenue du Rock'n'Roll",
        city="Esch-sur-Alzette",
        country="Luxembourg",
        start_date=date(2026, 5, 8),
        end_date=date(2026, 5, 10),
        website="https://hackathon.lu",
        cfp_url="https://hackathon.lu/cfp",
        cfp_deadline=date(2026, 4, 1),
        latitude=49.498600,
        longitude=5.980600,
        previous_edition_id=edition_2025.id,
    )
    if hackathon_tag:
        edition_2026.tags.append(hackathon_tag)
    db.session.add(edition_2026)
    db.session.flush()

    # --- Hotels linked to the 2026 edition ---
    hotel1 = Hotel(
        name="Hotel Parc Belle-Vue",
        address="5 Avenue Marie-Thérèse",
        city="Luxembourg",
        country="Luxembourg",
        website="https://www.parcbellevue.lu",
        phone="+352 45 34 41",
        rating=4,
        notes="Close to the Rockhal. Shuttle service available during the event.",
        latitude=49.611000,
        longitude=6.131900,
        event_id=edition_2026.id,
    )

    hotel2 = Hotel(
        name="ibis Luxembourg Aéroport Kirchberg",
        address="2 Rue du Fort Niedergrunewald",
        city="Luxembourg",
        country="Luxembourg",
        website="https://all.accor.com/hotel/1598/index.en.shtml",
        phone="+352 43 88 01",
        rating=3,
        notes="Budget-friendly option near Kirchberg. Easy tram connection to Esch.",
        latitude=49.623700,
        longitude=6.176200,
        event_id=edition_2026.id,
    )

    db.session.add_all([hotel1, hotel2])

    # --- Restaurants linked to the 2026 edition ---
    restaurant1 = Restaurant(
        name="La Brasserie du Parc",
        address="2 Rue du Parc",
        city="Esch-sur-Alzette",
        country="Luxembourg",
        cuisine="French",
        rating=4,
        notes="5-minute walk from the Rockhal. Good lunch menus during weekdays.",
        latitude=49.495200,
        longitude=5.979800,
        event_id=edition_2026.id,
    )

    restaurant2 = Restaurant(
        name="Pizza e Pasta Rockhal",
        address="10 Avenue du Rock'n'Roll",
        city="Esch-sur-Alzette",
        country="Luxembourg",
        cuisine="Italian",
        rating=3,
        notes="Right next to the venue. Quick service, good for groups.",
        latitude=49.499100,
        longitude=5.981400,
        event_id=edition_2026.id,
    )

    db.session.add_all([restaurant1, restaurant2])
    db.session.commit()

    print(f"Created: {edition_2024.name} (id={edition_2024.id})")
    print(f"Created: {edition_2025.name} (id={edition_2025.id})")
    print(f"Created: {edition_2026.name} (id={edition_2026.id})")
    print(f"Created hotel: {hotel1.name} (id={hotel1.id})")
    print(f"Created hotel: {hotel2.name} (id={hotel2.id})")
    print(f"Created restaurant: {restaurant1.name} (id={restaurant1.id})")
    print(f"Created restaurant: {restaurant2.name} (id={restaurant2.id})")
