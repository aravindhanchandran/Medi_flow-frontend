from sqlalchemy.orm import Session
from sqlalchemy import func
from ..models import MedicineHistory

def get_history(db: Session, medicine="Paracetamol"):

    records = (
        db.query(MedicineHistory)
        .filter(MedicineHistory.medicine == medicine)
        .order_by(MedicineHistory.date)
        .all()
    )

    return [
        {
            "date": r.date.isoformat(),
            "patients": r.patients,
            "quantity_used": r.quantity_used,
            "weather": r.weather,
            "temperature": r.temperature,
            "humidity": r.humidity,
            "disease": r.disease
        }
        for r in records
    ]