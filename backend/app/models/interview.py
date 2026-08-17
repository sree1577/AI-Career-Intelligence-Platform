from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, DateTime, Text, ForeignKey, JSON, Boolean
from sqlalchemy.orm import relationship
from backend.app.core.database import Base

class InterviewSession(Base):
    __tablename__ = "interview_sessions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    analysis_id = Column(Integer, ForeignKey("analyses.id", ondelete="CASCADE"), nullable=True)
    title = Column(String(255), default="Job-Targeted Technical & Behavioral Interview Prep")
    target_role = Column(String(255), nullable=True)
    company = Column(String(255), nullable=True)
    total_questions = Column(Integer, default=10)
    
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    user = relationship("User", back_populates="interview_sessions")
    analysis = relationship("Analysis", back_populates="interview_sessions")
    questions = relationship("InterviewQuestion", back_populates="session", cascade="all, delete-orphan")

class InterviewQuestion(Base):
    __tablename__ = "interview_questions"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(Integer, ForeignKey("interview_sessions.id", ondelete="CASCADE"), nullable=False)
    category = Column(String(50), nullable=False)  # Resume-based, Technical, System Design, Backend, SQL, DSA, Behavioral, Skill Gap
    difficulty = Column(String(50), default="Intermediate") # Beginner, Intermediate, Advanced
    question = Column(Text, nullable=False)
    context_source = Column(String(255), nullable=True)     # "From your Resume: FastAPI project" or "From JD requirement: Kubernetes"
    what_interviewer_looks_for = Column(Text, nullable=True)
    suggested_answer_framework = Column(Text, nullable=True) # STAR method or technical architecture outline
    sample_answer = Column(Text, nullable=True)
    user_answer = Column(Text, nullable=True)
    is_bookmarked = Column(Boolean, default=False)
    is_practiced = Column(Boolean, default=False)

    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    session = relationship("InterviewSession", back_populates="questions")
