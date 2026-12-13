from app.database import SessionLocal
from app.models import MedicineHistory

db = SessionLocal()

print(MedicineHistory.__table__.columns.keys())