from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session

from .database import Base, engine, SessionLocal
from . import models, schemas, crud
from .ai import predict_stock

from .ml.predict import predict_demand
from .services.forecast_service import get_forecast
from .services.analytics_service import get_analytics

from fastapi.middleware.cors import CORSMiddleware
from app.services.history_service import get_history

from app.services.analytics_s1 import (
    monthly_demand,
    medicine_usage,
    disease_distribution,
    weather_distribution
)

Base.metadata.create_all(bind=engine)

app = FastAPI(title="MediFlow AI")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/")
def home():
    return {"message": "MediFlow AI Running"}


@app.post("/medicines", response_model=schemas.MedicineResponse)
def create_medicine(
    medicine: schemas.MedicineCreate,
    db: Session = Depends(get_db)
):
    return crud.create_medicine(db, medicine)


@app.get("/medicines", response_model=list[schemas.MedicineResponse])
def get_medicines(db: Session = Depends(get_db)):
    return crud.get_all_medicines(db)

@app.get("/prediction")
def stock_prediction(db: Session = Depends(get_db)):
    medicines = crud.get_all_medicines(db)

    result = []

    for medicine in medicines:
        prediction = predict_stock(medicine)

        result.append({
            "medicine": medicine.name,
            "stock": medicine.stock,
            "daily_usage": medicine.daily_usage,
            "days_left": prediction["days_left"],
            "status": prediction["status"],
            "action": prediction["action"]
        })

    return result

@app.post("/patients", response_model=schemas.PatientResponse)
def create_patient(
    patient: schemas.PatientCreate,
    db: Session = Depends(get_db)
):
    return crud.create_patient(db, patient)


@app.get("/patients", response_model=list[schemas.PatientResponse])
def get_patients(db: Session = Depends(get_db)):
    return crud.get_all_patients(db)

@app.get("/usage")
def get_usage(db: Session = Depends(get_db)):
    return db.query(models.MedicineUsage).all()

# @app.get("/forecast")
# def forecast_demand(
#     month: int,
#     patients: int,
#     daily_usage: int,
# ):
#     demand = predict_demand(
#         month,
#         patients,
#         daily_usage
#     )
#     return{
#         "month": month,
#         "patients": patients,
#         "daily_usage": daily_usage,
#         "predicted_demand": demand
#     }

@app.get("/forecast")
def forecast_demand_service(db: Session = Depends(get_db)):
    return get_forecast(db)

@app.post("/phc-stock", response_model=schemas.PHCStockResponse)
def create_phc_stock(
    stock: schemas.PHCStockCreate,
    db: Session = Depends(get_db)
):
    return crud.create_phc_stock(db, stock)


@app.get("/phc-stock", response_model=list[schemas.PHCStockResponse])
def get_phc_stock(db: Session = Depends(get_db)):
    return crud.get_phc_stock(db)

@app.get("/analytics")
def analytics(db: Session = Depends(get_db)):
    return get_analytics(db)

@app.get("/history")
def history(
    medicine: str = "Paracetamol",
    db: Session = Depends(get_db)
):
    return get_history(db, medicine)

@app.get("/analytics/monthly-demand")
def get_monthly_demand(
    year: str = "All",
    medicine: str = "All",
    db: Session = Depends(get_db)
):
    return monthly_demand(
        db=db,
        year=year,
        medicine=medicine
    )


@app.get("/analytics/medicine-usage")
def get_medicine_usage(db: Session = Depends(get_db)):
    return medicine_usage(db)


@app.get("/analytics/disease")
def get_disease_distribution(db: Session = Depends(get_db)):
    return disease_distribution(db)


@app.get("/analytics/weather")
def get_weather_distribution(db: Session = Depends(get_db)):
    return weather_distribution(db)