import joblib
import pandas as pd
from datetime import datetime

# ==========================================
# Load Model
# ==========================================

model = joblib.load("app/ml/model_v2.pkl")

medicine_encoder = joblib.load(
    "app/ml/medicine_encoder_v2.pkl"
)

weather_encoder = joblib.load(
    "app/ml/weather_encoder_v2.pkl"
)

disease_encoder = joblib.load(
    "app/ml/disease_encoder_v2.pkl"
)

phc_encoder = joblib.load(
    "app/ml/phc_encoder_v2.pkl"
)

# ==========================================
# Prediction Function
# ==========================================

def predict_demand(
    patients: int,
    medicine: str,
    weather: str,
    disease: str,
    temperature: float,
    humidity: float,
    phc: str,
    prediction_date: datetime | None = None
):

    if prediction_date is None:
        prediction_date = datetime.now()

    year = prediction_date.year
    month = prediction_date.month
    day_of_week = prediction_date.weekday()
    weekend = 1 if day_of_week >= 5 else 0

    medicine = medicine_encoder.transform([medicine])[0]
    weather = weather_encoder.transform([weather])[0]
    disease = disease_encoder.transform([disease])[0]
    phc = phc_encoder.transform([phc])[0]

    features = pd.DataFrame([{

        "Year": year,
        "Month": month,
        "DayOfWeek": day_of_week,
        "Weekend": weekend,

        "patients": patients,

        "temperature": temperature,
        "humidity": humidity,

        "weather": weather,
        "disease": disease,

        "medicine": medicine,
        "phc": phc

    }])

    prediction = model.predict(features)

    return round(float(prediction[0]), 2)