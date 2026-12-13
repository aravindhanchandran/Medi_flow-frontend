import os
import requests
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("WEATHER_API_KEY")


def map_weather_code(code: int) -> str:
    """Convert Tomorrow.io weather codes into simple weather categories."""

    if code == 1000:
        return "Sunny"

    elif code in [1001, 1100, 1101, 1102, 1103]:
        return "Cloudy"

    elif code in [4000, 4001, 4200, 4201]:
        return "Rainy"

    elif code in [5000, 5001]:
        return "Snow"

    elif code == 2100:
        return "Fog"

    return "Unknown"


def analyze_health_risk(
    temperature: float,
    humidity: int,
    condition: str
):
    condition = condition.lower()

    result = {
        "weather": "Sunny",
        "risk_level": "Low",
        "possible_diseases": [],
        "priority_medicines": []
    }

    # Rain
    if condition == "rainy":

        result["weather"] = "Rainy"
        result["risk_level"] = "High"

        result["possible_diseases"] = [
            "Dengue",
            "Malaria",
            "Typhoid"
        ]

        result["priority_medicines"] = [
            "Paracetamol",
            "ORS",
            "IV Fluids"
        ]

    # Hot
    elif temperature >= 38:

        result["weather"] = "Hot"
        result["risk_level"] = "High"

        result["possible_diseases"] = [
            "Heat Stroke",
            "Dehydration"
        ]

        result["priority_medicines"] = [
            "ORS",
            "IV Fluids"
        ]

    # Cold
    elif temperature <= 18:

        result["weather"] = "Cold"
        result["risk_level"] = "Medium"

        result["possible_diseases"] = [
            "Flu",
            "Respiratory Infection"
        ]

        result["priority_medicines"] = [
            "Paracetamol",
            "Cough Syrup"
        ]

    # Humidity
    elif humidity >= 80:

        result["weather"] = "Cloudy"
        result["risk_level"] = "Medium"

        result["possible_diseases"] = [
            "Skin Infection",
            "Fungal Infection"
        ]

        result["priority_medicines"] = [
            "Antifungal Cream",
            "Antibiotics"
        ]

    return result


def get_weather(city: str = "Bengaluru"):

    try:

        if not API_KEY:
            raise ValueError("WEATHER_API_KEY missing")

        url = (
            f"https://api.tomorrow.io/v4/weather/forecast"
            f"?location={city}"
            f"&apikey={API_KEY}"
        )

        response = requests.get(url, timeout=10)
        response.raise_for_status()

        data = response.json()

        values = data["timelines"]["daily"][0]["values"]

        temperature = values["temperatureAvg"]
        humidity = values["humidityAvg"]
        weather_code = values["weatherCodeAvg"]

        condition = map_weather_code(weather_code)

        health = analyze_health_risk(
            temperature,
            humidity,
            condition
        )

        return {
            "city": city,
            "temperature": round(temperature, 1),
            "humidity": round(humidity),
            "condition": condition,

            "weather": health["weather"],
            "risk_level": health["risk_level"],

            "possible_diseases": health["possible_diseases"],
            "priority_medicines": health["priority_medicines"]
        }

    except Exception as e:

        print("Tomorrow.io Error:", e)

        return {
            "city": city,
            "temperature": 30,
            "humidity": 60,
            "condition": "Sunny",

            "weather": "Sunny",
            "risk_level": "Low",

            "possible_diseases": [],
            "priority_medicines": []
        }