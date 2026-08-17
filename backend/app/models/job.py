from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, DateTime, Text, ForeignKey, JSON, Boolean
from sqlalchemy.orm import relationship
from backend.app.core.database import Base

class JobDescription(Base):
    __tablename__ = "job_descriptions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    title = Column(String(255), nullable=False)
    company = Column(String(255), nullable=True)
    location = Column(String(255), nullable=True)
    source_type = Column(String(50), default="pasted")  # pasted, pdf, docx
    file_path = Column(String(500), nullable=True)
    raw_text = Column(Text, nullable=False)

    # Structured extracted content
    experience_requirements = Column(String(255), nullable=True)
    education_requirements = Column(String(255), nullable=True)
    required_skills = Column(JSON, default=list)      # list of string skill names
    preferred_skills = Column(JSON, default=list)     # list of string skill names
    responsibilities = Column(JSON, default=list)     # list of strings
    technologies = Column(JSON, default=list)         # list of strings
    domain_knowledge = Column(JSON, default=list)     # list of strings
    keywords = Column(JSON, default=list)             # list of strings

    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    user = relationship("User", back_populates="job_descriptions")
    job_skills = relationship("JobSkill", back_populates="job_description", cascade="all, delete-orphan")
    analyses = relationship("Analysis", back_populates="job_description", cascade="all, delete-orphan")

class JobSkill(Base):
    __tablename__ = "job_skills"

    id = Column(Integer, primary_key=True, index=True)
    job_id = Column(Integer, ForeignKey("job_descriptions.id", ondelete="CASCADE"), nullable=False)
    skill_id = Column(Integer, ForeignKey("skills.id", ondelete="CASCADE"), nullable=False)
    is_required = Column(Boolean, default=True)
    importance_weight = Column(Integer, default=5)  # 1 to 10

    job_description = relationship("JobDescription", back_populates="job_skills")
    skill = relationship("Skill", back_populates="job_skills")
