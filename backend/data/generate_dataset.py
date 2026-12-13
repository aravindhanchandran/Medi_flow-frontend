import random
import pandas as pd

# Number of records
NUM_ROWS = 5000

diseases = [
    "Normal",
    "Dengue",
    "Flu",
    "Diabetes",
    "Hypertension",
    "Asthma"
]

weather = [
    "Sunny",
    "Rainy",
    "Cloudy",
    "Hot",
    "Cold"
]

medicines = [
    "Paracetamol",
    "ORS",
    "Insulin",
    "Amoxicillin",
    "Vitamin C",
    "Inhaler"
]

rows = []

for _ in range(NUM_ROWS):

    month = random.randint(1, 12)

    patients = random.randint(40, 250)

    daily_usage = random.randint(20, 180)

    recurring_patients = random.randint(5, 80)

    disease = random.choice(diseases)

    weather_condition = random.choice(weather)

    medicine = random.choice(medicines)

    current_stock = random.randint(50, 500)

    # Simple realistic demand calculation
    demand = (
        daily_usage
        + recurring_patients * 0.6
        + patients * 0.25
    )

    if disease == "Dengue":
        demand += 40

    elif disease == "Flu":
        demand += 25

    elif disease == "Asthma":
        demand += 20

    if weather_condition == "Rainy":
        demand += 20

    elif weather_condition == "Cold":
        demand += 15

    rows.append([
        month,
        patients,
        daily_usage,
        disease,
        weather_condition,
        recurring_patients,
        medicine,
        current_stock,
        round(demand)
    ])

df = pd.DataFrame(
    rows,
    columns=[
        "Month",
        "Patients",
        "Daily_Usage",
        "Disease",
        "Weather",
        "Recurring_Patients",
        "Medicine",
        "Current_Stock",
        "Demand"
    ]
)

df.to_csv(
    "medicine_demand_dataset.csv",
    index=False
)

print("Dataset generated successfully!")
print(df.head())