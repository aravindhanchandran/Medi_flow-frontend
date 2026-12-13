def generate_alerts(
    status: str,
    medicine: str,
    prediction: float,
    current_stock: int,
    risk_level: str,
    disease_trend: str,
    expiry_alerts: list
):
    alerts = []

    # Stock alerts
    if status == "OUT OF STOCK":
        alerts.append({
            "type": "Critical",
            "message": f"{medicine} is out of stock."
        })

    elif status == "LOW STOCK":
        alerts.append({
            "type": "Warning",
            "message": f"{medicine} stock is running low."
        })

    # Weather alert
    if risk_level in ["High", "Very High"]:
        alerts.append({
            "type": "Weather",
            "message": f"Weather conditions may increase medicine demand."
        })

    # Disease alert
    if disease_trend != "Normal":
        alerts.append({
            "type": "Disease",
            "message": f"Increase in {disease_trend} cases detected."
        })

    # Expiry alerts
    for medicine_alert in expiry_alerts:
        alerts.append({
            "type": "Expiry",
            "message": (
                f"{medicine_alert['medicine']} expires in "
                f"{medicine_alert['days_left']} days."
            )
        })

    return alerts