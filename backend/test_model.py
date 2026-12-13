from app.database import SessionLocal
from app.models import Medicine

db = SessionLocal()

print("=" * 60)
print("Medicine Table")
print("=" * 60)

medicines = db.query(Medicine).all()

for medicine in medicines:
    print(f"Name         : {medicine.name}")
    print(f"Stock        : {medicine.stock}")
    print(f"Daily Usage  : {medicine.daily_usage}")
    print(f"Expiry Date  : {medicine.expiry_date}")
    print(f"Type         : {type(medicine.expiry_date)}")
    print("-" * 60)

db.close()