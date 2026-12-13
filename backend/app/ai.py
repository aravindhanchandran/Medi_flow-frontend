def predict_stock(medicine):
    if medicine.daily_usage == 0:
        return {
            "days_left": "Unlimited",
            "status": "Healthy",
            "action": "No action required"
        }

    days_left = medicine.stock / medicine.daily_usage

    if days_left <= 5:
        status = "Critical"
        action = "Order immediately"
    elif days_left <= 10:
        status = "Warning"
        action = "Reorder within 2 days"
    else:
        status = "Healthy"
        action = "Sufficient stock"

    return {
        "days_left": round(days_left, 1),
        "status": status,
        "action": action
    }