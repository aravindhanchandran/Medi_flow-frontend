from datetime import datetime
from sqlalchemy.orm import Session

from ..models import Patient, MedicineUsage, Medicine
from ..ml.predict import predict_demand
from .gemini_service import generate_response
from .weather_service import get_weather
from .disease_service import get_disease_trend
from .redistribution_service import recommend_transfer
from .expiry_service import get_expiring_medicines
from .alert_service import generate_alerts


def get_forecast(db: Session):

    month = datetime.now().month

    patients = db.query(Patient).count()

    usage = db.query(MedicineUsage).all()
    daily_usage = sum(item.quantity_used for item in usage)

    medicine = (
        db.query(Medicine)
        .filter(Medicine.name == "Paracetamol")
        .first()
    )

    medicine_name = medicine.name
    current_stock = medicine.stock

    weather_info = get_weather("Bengaluru")
    weather = weather_info["weather"]

    trend = get_disease_trend(db)

    history_disease = trend["dominant_disease"]
    history_cases = trend["cases"]
    history_risk = trend["risk_level"]

    expiry_alerts = get_expiring_medicines(db)

    weather_diseases = weather_info["possible_diseases"]

    if history_disease != "Normal":
        disease = history_disease
    elif weather_diseases:
        disease = weather_diseases[0]
    else:
        disease = "Normal"

    recurring_patients = (
        db.query(Patient)
        .filter(Patient.medicine == medicine_name)
        .count()
    )

    prediction = predict_demand(
        month=month,
        patients=patients,
        daily_usage=daily_usage,
        disease=disease,
        weather=weather,
        recurring_patients=recurring_patients,
        medicine=medicine_name,
        current_stock=current_stock
    )

    remaining = current_stock - prediction

    if remaining <= 0:
        status = "OUT OF STOCK"
        action = "Emergency reorder immediately"

    elif remaining <= 50:
        status = "LOW STOCK"
        action = "Reorder within 2 days"

    else:
        status = "SAFE"
        action = "No action required"

    redistribution_plan = []

    if status != "SAFE":

        required_units = prediction - current_stock

        redistribution_plan = recommend_transfer(
            db=db,
            medicine_name=medicine_name,
            required_units=required_units
        )

    ai_recommendation = generate_response(
        medicine=medicine_name,
        current_stock=current_stock,
        predicted_demand=prediction,
        status=status,
        redistribution_plan=redistribution_plan,
        risk_level=weather_info["risk_level"],
        weather=weather_info["weather"],
        possible_diseases=weather_info["possible_diseases"],
        priority_medicines=weather_info["priority_medicines"],
        disease_trend=history_disease,
        disease_cases=history_cases,
        disease_risk=history_risk,
        expiry_alerts=expiry_alerts
    )

    alerts = generate_alerts(
        status=status,
        medicine=medicine_name,
        prediction=prediction,
        current_stock=current_stock,
        risk_level=weather_info["risk_level"],
        disease_trend=history_disease,
        expiry_alerts=expiry_alerts
    )

    return {
        "month": month,
        "patients": patients,
        "daily_usage": daily_usage,

        "disease": disease,
        "weather": weather,
        "temperature": weather_info["temperature"],
        "humidity": weather_info["humidity"],
        "condition": weather_info["condition"],
        "risk_level": weather_info["risk_level"],
        "possible_diseases": weather_info["possible_diseases"],
        "priority_medicines": weather_info["priority_medicines"],
        "recurring_patients": recurring_patients,

        "disease_trend": history_disease,
        "disease_cases": history_cases,
        "disease_risk": history_risk,

        "expiry_alerts": expiry_alerts,

        "current_stock": current_stock,
        "predicted_demand": prediction,
        "remaining_stock": round(remaining, 2),

        "status": status,
        "action": action,

        "redistribution_plan": redistribution_plan,

        "ai_recommendation": ai_recommendation,
        "alerts": alerts
    }