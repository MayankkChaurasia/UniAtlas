from fastapi import APIRouter
from pydantic import BaseModel
import random

router = APIRouter()

class CameraFrameRequest(BaseModel):
    camera_id: str
    timestamp: str

class DetectionResponse(BaseModel):
    people_count: int
    density_level: float # 0.0 to 1.0
    unusual_activity_detected: bool
    bounding_boxes: list # mock data

@router.post("/crowd", response_model=DetectionResponse)
def analyze_crowd(req: CameraFrameRequest):
    """
    Simulates a computer vision model that analyzes a CCTV frame
    and returns crowd density metrics and anomaly detection.
    """
    count = random.randint(0, 150)
    density = min(count / 100.0, 1.0)
    unusual = random.random() < 0.05 # 5% chance of unusual activity

    return DetectionResponse(
        people_count=count,
        density_level=round(density, 2),
        unusual_activity_detected=unusual,
        bounding_boxes=[{"x": random.randint(0, 1920), "y": random.randint(0, 1080), "w": 50, "h": 100} for _ in range(count)[:5]]
    )
