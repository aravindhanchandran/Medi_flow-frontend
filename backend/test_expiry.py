from app.database import SessionLocal
from app.services.expiry_service import get_expiring_medicines
from app.models import Medicine   # <-- Add this import

db = SessionLocal()

print(get_expiring_medicines(db))

for medicine in db.query(Medicine).all():
    print(medicine.expiry_date, type(medicine.expiry_date))