import math
import pandas as pd
import joblib

from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)

# ==========================================
# Load Dataset
# ==========================================

print("Loading dataset...")

df = pd.read_csv("data/medicine_demand_dataset.csv")

print(f"Total Records : {len(df)}")

# ==========================================
# Encode Categorical Features
# ==========================================

disease_encoder = LabelEncoder()
weather_encoder = LabelEncoder()
medicine_encoder = LabelEncoder()

df["Disease"] = disease_encoder.fit_transform(df["Disease"])
df["Weather"] = weather_encoder.fit_transform(df["Weather"])
df["Medicine"] = medicine_encoder.fit_transform(df["Medicine"])

# ==========================================
# Feature Selection
# ==========================================

FEATURES = [
    "Month",
    "Patients",
    "Daily_Usage",
    "Disease",
    "Weather",
    "Recurring_Patients",
    "Medicine",
    "Current_Stock"
]

TARGET = "Demand"

X = df[FEATURES]
y = df[TARGET]

# ==========================================
# Train / Test Split
# ==========================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42
)

print(f"Training Records : {len(X_train)}")
print(f"Testing Records  : {len(X_test)}")

# ==========================================
# Train Random Forest
# ==========================================

print("\nTraining Random Forest Model...\n")

model = RandomForestRegressor(
    n_estimators=200,
    max_depth=10,
    random_state=42,
    n_jobs=-1
)

model.fit(X_train, y_train)

# ==========================================
# Model Prediction
# ==========================================

predictions = model.predict(X_test)

# ==========================================
# Model Evaluation
# ==========================================

mae = mean_absolute_error(y_test, predictions)

mse = mean_squared_error(y_test, predictions)

rmse = math.sqrt(mse)

r2 = r2_score(y_test, predictions)

print("=" * 50)
print("MODEL PERFORMANCE")
print("=" * 50)
print(f"MAE   : {mae:.2f}")
print(f"RMSE  : {rmse:.2f}")
print(f"R²    : {r2:.3f}")
print("=" * 50)

# ==========================================
# Feature Importance
# ==========================================

importance = pd.DataFrame({
    "Feature": FEATURES,
    "Importance": model.feature_importances_
})

importance = importance.sort_values(
    by="Importance",
    ascending=False
)

print("\nFeature Importance")
print("-" * 50)
print(importance.to_string(index=False))

# ==========================================
# Save Model
# ==========================================

joblib.dump(model, "app/ml/model.pkl")

joblib.dump(
    disease_encoder,
    "app/ml/disease_encoder.pkl"
)

joblib.dump(
    weather_encoder,
    "app/ml/weather_encoder.pkl"
)

joblib.dump(
    medicine_encoder,
    "app/ml/medicine_encoder.pkl"
)

print("\nModel saved successfully!")
print("Training completed successfully!")