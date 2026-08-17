from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text, ForeignKey, JSON, Float
from sqlalchemy.orm import relationship
from backend.app.core.database import Base

class Skill(Base):
    __tablename__ = "skills"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), unique=True, index=True, nullable=False)
    category = Column(String(100), default="Technical")  # Technical, Soft, Tool, Framework, Language, Cloud, Database

    resume_skills = relationship("ResumeSkill", back_populates="skill")
    job_skills = relationship("JobSkill", back_populates="skill")

class Resume(Base):
    __tablename__ = "resumes"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    title = Column(String(255), default="My Resume")
    file_name = Column(String(255), nullable=True)
    file_path = Column(String(500), nullable=True)
    file_type = Column(String(50), nullable=True)  # pdf, docx, pasted
    raw_text = Column(Text, nullable=True)
    
    # Structured extracted content
    parsed_name = Column(String(255), nullable=True)
    parsed_contact = Column(JSON, default=dict)       # email, phone, location, linkedin, github
    parsed_summary = Column(Text, nullable=True)
    parsed_education = Column(JSON, default=list)     # list of degree, institution, year, gpa
    parsed_experience = Column(JSON, default=list)    # list of role, company, duration, achievements/bullets
    parsed_projects = Column(JSON, default=list)      # list of title, tech, description, link
    parsed_skills = Column(JSON, default=list)        # categorized skill list
    parsed_certifications = Column(JSON, default=list)# list of cert name, issuer, date
    parsed_achievements = Column(JSON, default=list)  # list of strings
    parsed_languages = Column(JSON, default=list)     # list of strings

    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    user = relationship("User", back_populates="resumes")
    resume_skills = relationship("ResumeSkill", back_populates="resume", cascade="all, delete-orphan")
    analyses = relationship("Analysis", back_populates="resume", cascade="all, delete-orphan")

class ResumeSkill(Base):
    __tablename__ = "resume_skills"

    id = Column(Integer, primary_key=True, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id", ondelete="CASCADE"), nullable=False)
    skill_id = Column(Integer, ForeignKey("skills.id", ondelete="CASCADE"), nullable=False)
    confidence_score = Column(Float, default=1.0)
    context_found = Column(Text, nullable=True)

    resume = relationship("Resume", back_populates="resume_skills")
    skill = relationship("Skill", back_populates="resume_skills")
