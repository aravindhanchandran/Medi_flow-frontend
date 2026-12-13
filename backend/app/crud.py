from sqlalchemy.orm import Session
from .models import Medicine, Patient,MedicineUsage, PHCStock
from .schemas import MedicineCreate, PatientCreate, PHCStockCreate
from fastapi import HTTPException
from datetime import date

def create_medicine(db: Session, medicine: MedicineCreate):
    db_medicine = Medicine(**medicine.model_dump())
    db.add(db_medicine)
    db.commit()
    db.refresh(db_medicine)
    return db_medicine

def get_all_medicines(db: Session):
    return db.query(Medicine).all()
from fastapi import HTTPException

def create_patient(db: Session, patient: PatientCreate):

    db_patient = Patient(**patient.model_dump())

    medicine = (
        db.query(Medicine)
        .filter(Medicine.name == patient.medicine)
        .first()
    )

    if medicine is None:
        raise HTTPException(
            status_code=404,
            detail="Medicine not found"
        )

    if medicine.stock < patient.quantity:
        raise HTTPException(
            status_code=400,
            detail="Not enough stock"
        )

    medicine.stock -= patient.quantity
    update_usage(
        db,
        patient.medicine,
        patient.quantity
)
    db.add(db_patient)
    db.commit()
    db.refresh(db_patient)

    return db_patient


def get_all_patients(db: Session):
    return db.query(Patient).all()

from datetime import date

def update_usage(db: Session, medicine_name: str, quantity: int):

    today = str(date.today())

    usage = (
        db.query(MedicineUsage)
        .filter(
            MedicineUsage.medicine == medicine_name,
            MedicineUsage.date == today
        )
        .first()
    )

    if usage:
        usage.quantity_used += quantity
    else:
        usage = MedicineUsage(
            medicine=medicine_name,
            date=today,
            quantity_used=quantity
        )
        db.add(usage)

def create_phc_stock(db: Session, stock: PHCStockCreate):
    db_stock = PHCStock(**stock.model_dump())
    db.add(db_stock)
    db.commit()
    db.refresh(db_stock)
    return db_stock


def get_phc_stock(db: Session):
    return db.query(PHCStock).all()