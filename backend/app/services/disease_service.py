from datetime import date, timedelta
from sqlalchemy.orm import Session
from ..models import Patient


def get_disease_trend(db: Session):
    """
    Analyze patient records from the last 30 days
    and identify the dominant disease.
    """

    today = date.today()
    last_30_days = today - timedelta(days=30)

    patients = (
        db.query(Patient)
        .filter(Patient.visit_date >= str(last_30_days))
        .all()
    )

    disease_count = {}
    for patient in patients:
        disease = patient.disease

        if disease in disease_count:
            disease_count[disease] += 1
        else:
            disease_count[disease] = 1

    # No patient records
    if not disease_count:
        return {
            "dominant_disease": "Normal",
            "cases": 0,
            "risk_level": "Low"
        }

    dominant = max(
        disease_count,
        key=disease_count.get
    )

    cases = disease_count[dominant]

    if cases >= 30:
        risk = "High"
    elif cases >= 10:
        risk = "Medium"
    else:
        risk = "Low"

    return {
        "dominant_disease": dominant,
        "cases": cases,
        "risk_level": risk
    }