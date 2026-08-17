from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Float, DateTime, Text, ForeignKey, JSON
from sqlalchemy.orm import relationship
from backend.app.core.database import Base

class Analysis(Base):
    __tablename__ = "analyses"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    resume_id = Column(Integer, ForeignKey("resumes.id", ondelete="CASCADE"), nullable=False)
    job_description_id = Column(Integer, ForeignKey("job_descriptions.id", ondelete="CASCADE"), nullable=False)
    
    # Core Match Scores (0 - 100)
    overall_match_score = Column(Float, nullable=False)
    ats_score = Column(Float, nullable=False)
    technical_skill_score = Column(Float, nullable=False)
    experience_score = Column(Float, nullable=False)
    education_score = Column(Float, nullable=False)
    projects_score = Column(Float, nullable=False)
    keywords_score = Column(Float, nullable=False)
    responsibilities_score = Column(Float, nullable=False)
    interview_readiness_score = Column(Float, default=70.0)

    # Score Explanations & Evidence Dictionary
    score_explanations = Column(JSON, default=dict)
    
    # Resume Analysis Summary
    resume_strengths = Column(JSON, default=list)       # list of strings
    resume_weaknesses = Column(JSON, default=list)      # list of strings
    quality_metrics = Column(JSON, default=dict)        # action verbs score, metrics score, clarity etc.

    # Match Breakdown Categories
    strong_matches = Column(JSON, default=list)         # list of {skill, resume_evidence, importance}
    partial_matches = Column(JSON, default=list)        # list of {skill, resume_evidence, missing_depth, recommendation}
    missing_skills = Column(JSON, default=list)         # list of {skill, is_required, priority, recommendation}
    keyword_matches = Column(JSON, default=list)        # list of {keyword, in_resume, frequency, importance}
    
    # Responsibility Alignment Matrix
    responsibility_alignments = Column(JSON, default=list) # list of {requirement, resume_evidence, alignment_status, explanation}

    # Meta
    provider_used = Column(String(50), default="demo")
    is_demo = Column(Integer, default=1)  # 1 for demo mode, 0 for live AI

    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    user = relationship("User", back_populates="analyses")
    resume = relationship("Resume", back_populates="analyses")
    job_description = relationship("JobDescription", back_populates="analyses")
    
    skill_gaps = relationship("SkillGap", back_populates="analysis", cascade="all, delete-orphan")
    recommendations = relationship("ResumeRecommendation", back_populates="analysis", cascade="all, delete-orphan")
    optimizations = relationship("ResumeOptimization", back_populates="analysis", cascade="all, delete-orphan")
    roadmaps = relationship("CareerRoadmap", back_populates="analysis", cascade="all, delete-orphan")
    interview_sessions = relationship("InterviewSession", back_populates="analysis", cascade="all, delete-orphan")

class SkillGap(Base):
    __tablename__ = "skill_gaps"

    id = Column(Integer, primary_key=True, index=True)
    analysis_id = Column(Integer, ForeignKey("analyses.id", ondelete="CASCADE"), nullable=False)
    skill_name = Column(String(100), nullable=False)
    category = Column(String(50), default="Technical")
    status = Column(String(50), nullable=False)          # strong, partial, missing
    requirement_type = Column(String(50), default="Required") # Required vs Preferred
    current_evidence = Column(Text, nullable=True)
    priority = Column(String(50), default="Medium")      # High, Medium, Low
    recommendation = Column(Text, nullable=False)

    analysis = relationship("Analysis", back_populates="skill_gaps")

class ResumeRecommendation(Base):
    __tablename__ = "resume_recommendations"

    id = Column(Integer, primary_key=True, index=True)
    analysis_id = Column(Integer, ForeignKey("analyses.id", ondelete="CASCADE"), nullable=False)
    category = Column(String(50), default="Content")    # Content, Keywords, Experience, Projects, Formatting
    current_issue = Column(Text, nullable=False)
    why_it_matters = Column(Text, nullable=False)
    recommended_change = Column(Text, nullable=False)
    impact_level = Column(String(50), default="High")   # High, Medium, Low
    before_example = Column(Text, nullable=True)
    after_example = Column(Text, nullable=True)

    analysis = relationship("Analysis", back_populates="recommendations")

class ResumeOptimization(Base):
    __tablename__ = "resume_optimizations"

    id = Column(Integer, primary_key=True, index=True)
    analysis_id = Column(Integer, ForeignKey("analyses.id", ondelete="CASCADE"), nullable=False)
    section_name = Column(String(100), nullable=False)   # Summary, Experience, Projects, Skills
    original_content = Column(Text, nullable=False)
    optimized_content = Column(Text, nullable=False)
    changes_made = Column(JSON, default=list)            # list of specific non-hallucinatory improvements made
    safety_notes = Column(Text, default="Guaranteed 0% fabrication. Only genuine experience restyled.")

    analysis = relationship("Analysis", back_populates="optimizations")
