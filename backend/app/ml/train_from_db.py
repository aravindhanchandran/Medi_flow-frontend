import pandas as pd

from app.database import SessionLocal
from app.models import MedicineHistory
from sklearn.preprocessing import LabelEncoder

import math
import joblib

from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)

db = SessionLocal()

query = db.query(MedicineHistory).all()

data = []

for row in query:

    data.append({
        "date": row.date,
        "medicine": row.medicine,
        "patients": row.patients,
        "quantity_used": row.quantity_used,
        "weather": row.weather,
        "temperature": row.temperature,
        "humidity": row.humidity,
        "disease": row.disease,
        "phc": row.phc

    })

df = pd.DataFrame(data)
db.close()
# ==========================================
# Date Feature Engineering
# ==========================================

df["date"] = pd.to_datetime(df["date"])
df["Year"] = df["date"].dt.year
df["Month"] = df["date"].dt.month
df["Day"] = df["date"].dt.day
df["DayOfWeek"] = df["date"].dt.dayofweek
df["Quarter"] = df["date"].dt.quarter
df["Weekend"] = (
    df["DayOfWeek"] >= 5
).astype(int)

# ==========================================
# Encode Categorical Features
# ==========================================

medicine_encoder = LabelEncoder()
weather_encoder = LabelEncoder()
disease_encoder = LabelEncoder()
phc_encoder = LabelEncoder()

df["medicine"] = medicine_encoder.fit_transform(df["medicine"])
df["weather"] = weather_encoder.fit_transform(df["weather"])
df["disease"] = disease_encoder.fit_transform(df["disease"])
df["phc"] = phc_encoder.fit_transform(df["phc"])

# -----------------------------
# CREATE FEATURES  ← ADD HERE
# -----------------------------

FEATURES = [
    "Year",
    "Month",
    "DayOfWeek",
    "Weekend",
    "patients",
    "temperature",
    "humidity",
    "weather",
    "disease",
    "medicine",
    "phc"
]

TARGET = "quantity_used"

X = df[FEATURES]
y = df[TARGET]

# ==========================================
# Train/Test Split
# ==========================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42
)

print(f"\nTraining Records : {len(X_train)}")
print(f"Testing Records  : {len(X_test)}")

# ==========================================
# Train Model
# ==========================================

print("\nTraining Random Forest...\n")

model = RandomForestRegressor(
    n_estimators=200,
    max_depth=10,
    random_state=42,
    n_jobs=-1
)

model.fit(X_train, y_train)

print("Model training completed.")

# ==========================================
# Model Evaluation
# ==========================================

predictions = model.predict(X_test)

mae = mean_absolute_error(y_test, predictions)

mse = mean_squared_error(y_test, predictions)

rmse = math.sqrt(mse)

r2 = r2_score(y_test, predictions)

print("\n===================================")
print("MODEL PERFORMANCE")
print("===================================")
print(f"MAE  : {mae:.2f}")
print(f"RMSE : {rmse:.2f}")
print(f"R²   : {r2:.3f}")
print("===================================\n")
# ==========================================
# Feature Importance
# ==========================================

importance = (
    pd.DataFrame({
        "Feature": FEATURES,
        "Importance": model.feature_importances_
    })
    .sort_values(
        by="Importance",
        ascending=False
    )
)

print("Feature Importance\n")
print(importance)
# ==========================================
# Save Model
# ==========================================

joblib.dump(model, "app/ml/model_v2.pkl")
joblib.dump(
    medicine_encoder,
    "app/ml/medicine_encoder_v2.pkl"
)
joblib.dump(
    weather_encoder,
    "app/ml/weather_encoder_v2.pkl"
)
joblib.dump(
    disease_encoder,
    "app/ml/disease_encoder_v2.pkl"
)
joblib.dump(
    phc_encoder,
    "app/ml/phc_encoder_v2.pkl"
)


print("\n===================================")
print("Database Model Training Completed")
print("===================================")

