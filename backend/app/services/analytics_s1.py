from sqlalchemy.orm import Session
from sqlalchemy import func

from ..models import MedicineHistory
from sqlalchemy import extract

# ----------------------------------------
# Monthly Demand Trend
# ----------------------------------------

def monthly_demand(db, year="All", medicine="All"):

    query = db.query(
        func.strftime("%Y-%m", MedicineHistory.date).label("month"),
        func.sum(MedicineHistory.quantity_used).label("quantity")
    )

    if year != "All":
        query = query.filter(
            extract("year", MedicineHistory.date) == int(year)
        )

    if medicine != "All":
        query = query.filter(
            MedicineHistory.medicine == medicine
        )

    rows = (
        query
        .group_by("month")
        .order_by("month")
        .all()
    )

    return [
        {
            "month": r.month,
            "quantity": r.quantity
        }
        for r in rows
    ]

# ----------------------------------------
# Medicine Usage
# ----------------------------------------

def medicine_usage(db: Session):

    rows = (
        db.query(
            MedicineHistory.medicine,
            func.sum(MedicineHistory.quantity_used).label("quantity")
        )
        .group_by(MedicineHistory.medicine)
        .all()
    )

    return [
        {
            "medicine": r.medicine,
            "quantity": r.quantity
        }
        for r in rows
    ]


# ----------------------------------------
# Disease Distribution
# ----------------------------------------

def disease_distribution(db: Session):

    rows = (
        db.query(
            MedicineHistory.disease,
            func.count().label("cases")
        )
        .group_by(MedicineHistory.disease)
        .all()
    )

    return [
        {
            "disease": r.disease,
            "cases": r.cases
        }
        for r in rows
    ]


# ----------------------------------------
# Weather Distribution
# ----------------------------------------

def weather_distribution(db: Session):

    rows = (
        db.query(
            MedicineHistory.weather,
            func.count().label("days")
        )
        .group_by(MedicineHistory.weather)
        .all()
    )

    return [
        {
            "weather": r.weather,
            "days": r.days
        }
        for r in rows
    ]