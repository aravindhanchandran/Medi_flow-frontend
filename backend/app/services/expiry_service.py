from datetime import date
from ..models import Medicine


def get_expiring_medicines(db, days=30):

    medicines = db.query(Medicine).all()
    alerts = []

    today = date.today()

    for medicine in medicines:

        expiry = medicine.expiry_date

        if expiry is None:
            continue

        days_left = (expiry - today).days

        if 0 <= days_left <= days:
            alerts.append({
                "medicine": medicine.name,
                "expiry_date": expiry.isoformat(),
                "days_left": days_left,
                "stock": medicine.stock
            })

    return alerts