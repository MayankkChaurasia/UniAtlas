from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from prediction_models.occupancy import router as occupancy_router
from crowd_detection.detector import router as detector_router
from assistant.chatbot import router as chatbot_router

app = FastAPI(
    title="Smart Campus AI Services",
    description="AI and Machine Learning microservices for Smart Campus Digital Twin",
    version="1.0.0"
)

# CORS configuration to allow all origins since it's a local development system
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(occupancy_router, prefix="/api/v1/predict")
app.include_router(detector_router, prefix="/api/v1/vision")
app.include_router(chatbot_router, prefix="/api/v1/assistant")

@app.get("/health")
def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
