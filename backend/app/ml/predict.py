import joblib
import pandas as pd
# Load trained model
model = joblib.load("app/ml/model.pkl")

# Load encoders
disease_encoder = joblib.load("app/ml/disease_encoder.pkl")
weather_encoder = joblib.load("app/ml/weather_encoder.pkl")
medicine_encoder = joblib.load("app/ml/medicine_encoder.pkl")


def predict_demand(
    month: int,
    patients: int,
    daily_usage: int,
    disease: str,
    weather: str,
    recurring_patients: int,
    medicine: str,
    current_stock: int
):
    # Encode categorical values
    disease = disease_encoder.transform([disease])[0]
    weather = weather_encoder.transform([weather])[0]
    medicine = medicine_encoder.transform([medicine])[0]

    features = pd.DataFrame([{
        "Month": month,
        "Patients": patients,
        "Daily_Usage": daily_usage,
        "Disease": disease,
        "Weather": weather,
        "Recurring_Patients": recurring_patients,
        "Medicine": medicine,
        "Current_Stock": current_stock
    }])

    prediction = model.predict(features)

    return round(float(prediction[0]), 2)