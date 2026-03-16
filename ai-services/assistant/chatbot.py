from fastapi import APIRouter
from pydantic import BaseModel
import re

router = APIRouter()

class ChatRequest(BaseModel):
    user_id: str
    message: str

class ChatResponse(BaseModel):
    reply: str
    intent: str
    confidence: float
    action_data: dict = {}

@router.post("/chat", response_model=ChatResponse)
def handle_chat(req: ChatRequest):
    """
    Simulated AI NLP Chatbot endpoint.
    Recognizes intents based on basic keyword matching for demo purposes.
    """
    msg = req.message.lower()
    
    if "where is" in msg or "navigate" in msg or "find" in msg:
        room_match = re.search(r'room\s+([a-zA-Z0-9]+)', msg)
        building_match = re.search(r'(library|cafeteria|admin|gym)', msg)
        
        target = "the requested location"
        if room_match: target = f"Room {room_match.group(1).upper()}"
        elif building_match: target = building_match.group(1).capitalize()
        
        return ChatResponse(
            reply=f"I can help you find {target}. Let me pull up the navigation map for you.",
            intent="navigation",
            confidence=0.89,
            action_data={"target": target, "action": "open_map"}
        )
        
    elif "event" in msg or "happening" in msg:
        return ChatResponse(
            reply="Today we have the Tech Symposium in the Main Auditorium at 2 PM.",
            intent="events",
            confidence=0.92,
            action_data={"action": "show_events"}
        )
        
    elif "parking" in msg or "park" in msg:
        return ChatResponse(
            reply="The North Parking lot is currently 85% full. I recommend the East lot which has more availability.",
            intent="parking",
            confidence=0.95,
            action_data={"lot": "East", "action": "show_parking"}
        )
        
    else:
        return ChatResponse(
            reply="I'm your Campus AI Assistant. I can help you find rooms, check event schedules, or locate parking. How can I assist you?",
            intent="general_help",
            confidence=0.99
        )
