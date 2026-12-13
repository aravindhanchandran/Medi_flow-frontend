from app.ml.predict import predict_demand

prediction = predict_demand(
    month=7,
    patients=180,
    daily_usage=145,
    disease="Dengue",
    weather="Rainy",
    recurring_patients=52,
    medicine="Paracetamol",
    current_stock=250
)

print(prediction)