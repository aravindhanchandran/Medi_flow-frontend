from sqlalchemy.orm import Session
from ..models import PHCStock

def recommend_transfer(
    db: Session,
    medicine_name: str,
    required_units: float
):
    """
    Find PHCs that can donate medicine.
    Returns a list like:
    [
        {
            "phc": "PHC-Erode",
            "transfer_units": 120
        }
    ]
    """
    donors = (
        db.query(PHCStock)
        .filter(
            PHCStock.medicine == medicine_name,
            PHCStock.stock > 100
        )
        .order_by(PHCStock.stock.desc())
        .all()
    )

    plan = []
    remaining = int(required_units)
    for donor in donors:
        if remaining <= 0:
            break
        # Keep at least 100 units in donor PHC
        available = donor.stock - 100
        if available <= 0:
            continue
        transfer = min(available, remaining)
        plan.append(
            {
                "phc": donor.phc,
                "transfer_units": transfer
            }
        )
        remaining -= transfer

    return plan