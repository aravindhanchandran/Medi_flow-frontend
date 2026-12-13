from sqlalchemy import Column, Integer, String, Date, Float
from .database import Base
from datetime import date

class Medicine(Base):
    __tablename__ = "medicines"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    stock = Column(Integer, nullable=False)
    daily_usage = Column(Integer, nullable=False)
    # expiry_date = Column(String)
    expiry_date = Column(Date)

class Patient(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    age = Column(Integer)
    gender = Column(String)
    disease = Column(String)
    medicine = Column(String)
    quantity = Column(Integer)
    phc = Column(String)
    visit_date = Column(String)
    disease = Column(String)

class MedicineUsage(Base):
    __tablename__ = "medicine_usage"

    id = Column(Integer, primary_key=True, index=True)
    medicine = Column(String)
    date = Column(String)
    quantity_used = Column(Integer)

class PHCStock(Base):
    __tablename__ = "phc_stock"

    id = Column(Integer, primary_key=True, index=True)
    phc = Column(String)
    medicine = Column(String)
    stock = Column(Integer)

class MedicineHistory(Base):
    __tablename__ = "medicine_history"
    id = Column(Integer, primary_key=True, index=True)
    date = Column(Date, default=date.today)
    medicine = Column(String)
    patients = Column(Integer)
    quantity_used = Column(Integer)
    weather = Column(String)
    temperature = Column(Float)
    humidity = Column(Float)
    disease = Column(String)
    phc = Column(String)