from sqlalchemy.orm import Session
from ..models import Patient, Medicine


def get_analytics(db: Session):
    medicines = db.query(Medicine).all()
    total_patients = db.query(Patient).count()
    critical = 0
    low = 0
    safe = 0

    for medicine in medicines:
        if medicine.stock <= 0:
            critical += 1
        elif medicine.stock <= 50:
            low += 1

        else:
            safe += 1
    return {
        "total_patients": total_patients,
        "total_medicines": len(medicines),
        "critical_medicines": critical,
        "low_stock": low,
        "safe_stock": safe
    }