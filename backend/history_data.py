from datetime import date, timedelta
import random

from app.database import SessionLocal
from app.models import MedicineHistory

db = SessionLocal()

# Clear old data
db.query(MedicineHistory).delete()

START_DATE = date(2022, 1, 1)
END_DATE = date.today()

medicines = {
    "Paracetamol": 1.40,
    "Amoxicillin": 0.80,
    "Azithromycin": 0.55,
    "ORS": 0.70,
    "Insulin": 0.25,
    "Cetirizine": 0.45
}

current = START_DATE

while current <= END_DATE:

    month = current.month

    # -----------------------------
    # Weather & Disease by Season
    # -----------------------------

    if month in [6, 7, 8, 9]:

        weather = "Rainy"

        disease = random.choice([
            "Dengue",
            "Malaria",
            "Viral Fever"
        ])

        temperature = random.randint(25, 30)
        humidity = random.randint(80, 95)

        base_patients = random.randint(55, 90)

    elif month in [10, 11]:

        weather = "Cloudy"

        disease = "Viral Fever"

        temperature = random.randint(27, 31)
        humidity = random.randint(70, 85)

        base_patients = random.randint(40, 65)

    elif month in [12, 1]:

        weather = "Cold"

        disease = "Flu"

        temperature = random.randint(20, 27)
        humidity = random.randint(60, 75)

        base_patients = random.randint(35, 55)

    else:

        weather = "Sunny"

        disease = "Normal"

        temperature = random.randint(31, 39)
        humidity = random.randint(45, 65)

        base_patients = random.randint(20, 40)

    # -----------------------------
    # Weekend Effect
    # -----------------------------

    if current.weekday() >= 5:
        base_patients = int(base_patients * 0.80)

    # -----------------------------
    # Population Growth
    # -----------------------------

    growth = {
        2022: 1.00,
        2023: 1.05,
        2024: 1.10,
        2025: 1.16,
        2026: 1.22
    }

    patients = int(base_patients * growth[current.year])

    # -----------------------------
    # Generate records for each medicine
    # -----------------------------

    for medicine, multiplier in medicines.items():

        quantity = int(
            patients *
            multiplier *
            random.uniform(0.9, 1.2)
        )

        record = MedicineHistory(

            date=current,

            medicine=medicine,

            patients=patients,

            quantity_used=quantity,

            weather=weather,

            temperature=temperature,

            humidity=humidity,

            disease=disease,

            phc="PHC-Bengaluru"

        )

        db.add(record)

    current += timedelta(days=1)

db.commit()

total = db.query(MedicineHistory).count()

db.close()

print("=" * 50)
print("Mediflow AI Historical Dataset Generated")
print("=" * 50)
print(f"Total Records : {total}")
print(f"Period        : {START_DATE} to {END_DATE}")
print(f"Medicines     : {len(medicines)}")
print("Dataset Ready for Charts & ML")