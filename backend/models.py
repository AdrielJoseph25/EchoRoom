from sqlalchemy import Column, Integer, String, Text, Float, DateTime
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

Base = declarative_base()

class DebateSession(Base):
    __tablename__ = "debate_sessions"
    id = Column(Integer, primary_key=True, index=True)
    topic = Column(String(500))
    created_at = Column(DateTime, default=datetime.utcnow)

class DebateTurn(Base):
    __tablename__ = "debate_turns"
    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(Integer)
    speaker = Column(String(50))   # "user" or "ai"
    message = Column(Text)
    score = Column(Float, nullable=True)
    timestamp = Column(DateTime, default=datetime.utcnow)