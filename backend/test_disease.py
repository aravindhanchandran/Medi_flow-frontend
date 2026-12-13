from app.database import SessionLocal
from app.services.disease_service import get_disease_trend

db = SessionLocal()
print(get_disease_trend(db))
