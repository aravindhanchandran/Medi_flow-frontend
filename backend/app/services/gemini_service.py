import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


def generate_response(
    medicine: str,
    current_stock: int,
    predicted_demand: float,
    status: str,
    # source_phc: str | None,
    # available_stock: int | None,
    redistribution_plan: list,
    risk_level: str,
    weather: str,
    possible_diseases: list,
    priority_medicines: list,
    disease_trend: str,
    disease_cases: int,
    disease_risk: str,
    expiry_alerts: list
):
    # 1. Build redistribution text
    transfer_text = ""
    if redistribution_plan:
        for item in redistribution_plan:
            transfer_text += (
                f"- {item['transfer_units']} units "
                f"from {item['phc']}\n"
            )
    else:
        transfer_text = "No redistribution required."
    prompt = f"""
You are an AI healthcare logistics assistant for Government Primary Health Centres.

Current Situation
-----------------
Medicine: {medicine}
Current Stock: {current_stock}
Predicted Demand: {predicted_demand}
Stock Status: {status}

Weather: {weather}
Health Risk Level: {risk_level}

Possible Diseases:
{", ".join(possible_diseases)}

Priority Medicines:
{", ".join(priority_medicines)}

Dominant Disease Trend: {disease_trend}
Cases in Last 30 Days: {disease_cases}
Disease Risk: {disease_risk}

Recommended Redistribution Plan:
{transfer_text}

Instructions:
1. Explain why medicine demand is increasing.
2. Mention weather and disease trends.
3. Recommend stock transfer if needed.
4. Suggest preventive actions for PHC staff.
5. Keep the response under 120 words.
"""

    try:
        response = client.models.generate_content(
            # model="gemini-2.5-flash",
            model = "gemini-3.1-flash-lite",
            contents=prompt
        )

        return response.text

    # except Exception as e:
    #     return f"Gemini Error: {e}"


    except Exception:

        recommendation = f"""
Medicine: {medicine}

Status: {status}

Weather: {weather}

Disease Trend: {disease_trend}

Recommended Actions

• Execute the redistribution plan.
• Monitor disease trend and patient demand.
• Review expiry alerts before ordering new stock.
• Continue surveillance for seasonal diseases.
"""

        return recommendation