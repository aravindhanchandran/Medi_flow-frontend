from app.services.gemini_service import generate_response

response = generate_response(
    medicine="Paracetamol",
    current_stock=25,
    predicted_demand=236.27,
    status="OUT OF STOCK",
    redistribution_plan=[
        {
            "phc": "PHC-Erode",
            "transfer_units": 211
        }
    ],
    risk_level="Low",
    weather="Sunny",
    possible_diseases=[],
    priority_medicines=[],
    disease_trend="Dengue",
    disease_cases=3,
    disease_risk="Low"
)
print(response)