import os
import uuid
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.orm import Session
from dotenv import load_dotenv

from database import create_tables, get_db
from models import DebateSession, DebateTurn
from debate import get_ai_rebuttal
from scoring import score_argument
from memory import clear_memory

load_dotenv()

app = FastAPI(title="EchoRoom API")

# Allow React frontend to talk to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create database tables on startup
create_tables()

# ─── Request/Response Models ───────────────────────────────────────────────

class StartDebateRequest(BaseModel):
    topic: str

class ArgumentRequest(BaseModel):
    session_id: str
    topic: str
    argument: str

# ─── Routes ────────────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"message": "EchoRoom API is running!"}

@app.post("/debate/start")
def start_debate(req: StartDebateRequest, db: Session = Depends(get_db)):
    """Create a new debate session."""
    session_id = str(uuid.uuid4())
    
    db_session = DebateSession(
        id=None,
        topic=req.topic
    )
    # We use session_id as a string UUID, store topic in DB
    new_session = DebateSession(topic=req.topic)
    db.add(new_session)
    db.commit()
    db.refresh(new_session)

    return {
        "session_id": session_id,
        "db_session_id": new_session.id,
        "topic": req.topic,
        "message": f"Debate started! Topic: {req.topic}. Make your opening argument!"
    }

@app.post("/debate/argue")
def submit_argument(req: ArgumentRequest, db: Session = Depends(get_db)):
    """User submits an argument, AI rebuts, both get scored."""
    
    # Score user's argument
    user_score = score_argument(req.argument, req.topic)
    
    # Get AI rebuttal
    ai_response = get_ai_rebuttal(req.session_id, req.topic, req.argument)
    
    # Score AI's rebuttal
    ai_score = score_argument(ai_response, req.topic)

    # Save both turns to database
    user_turn = DebateTurn(
        session_id=0,
        speaker="user",
        message=req.argument,
        score=user_score["overall"]
    )
    ai_turn = DebateTurn(
        session_id=0,
        speaker="ai",
        message=ai_response,
        score=ai_score["overall"]
    )
    db.add(user_turn)
    db.add(ai_turn)
    db.commit()

    return {
        "ai_rebuttal": ai_response,
        "user_score": user_score,
        "ai_score": ai_score
    }

@app.post("/debate/end/{session_id}")
def end_debate(session_id: str):
    """Clear memory when debate ends."""
    clear_memory(session_id)
    return {"message": "Debate ended. Memory cleared."}

@app.get("/health")
def health():
    return {"status": "ok"}