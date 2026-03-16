from fastapi import APIRouter
from pydantic import BaseModel
from typing import List
import random
import datetime

router = APIRouter()

class PredictionRequest(BaseModel):
    building_id: str
    target_time: str # ISO format string

class PredictionResponse(BaseModel):
    predicted_occupancy: int
    confidence: float
    peak_hours: List[str]

@router.post("/occupancy", response_model=PredictionResponse)
def predict_occupancy(req: PredictionRequest):
    """
    Simulates a machine learning model predicting building occupancy.
    In a real scenario, this would load a Scikit-Learn or TensorFlow model
    and use historical data to infer the occupancy count.
    """
    try:
        dt = datetime.datetime.fromisoformat(req.target_time.replace("Z", "+00:00"))
    except ValueError:
        dt = datetime.datetime.now()
        
    hour = dt.hour
    
    # Simulate higher occupancy during work hours (9 to 17)
    if 9 <= hour <= 17:
        base = random.randint(100, 500)
    else:
        base = random.randint(10, 50)
        
    return PredictionResponse(
        predicted_occupancy=base,
        confidence=round(random.uniform(0.70, 0.95), 2),
        peak_hours=["10:00", "12:00", "14:00"]
    )
