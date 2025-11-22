from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/emotion")
async def get_emotion():
    """
    Returns the latest detected emotion from current_emotion.txt
    """
    try:
        if not os.path.exists("current_emotion.txt"):
            return {"emotion": "neutral"}

        with open("current_emotion.txt", "r") as f:
            emotion = f.read().strip()
        
        return {"emotion": emotion if emotion else "neutral"}

    except Exception as e:
        return {"emotion": "neutral"}
