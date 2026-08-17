from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel

class JobCreate(BaseModel):
    title: str
    company: Optional[str] = None
    location: Optional[str] = None
    raw_text: str

class JobParsedData(BaseModel):
    title: str
    company: Optional[str] = None
    location: Optional[str] = None
    experience_requirements: Optional[str] = None
    education_requirements: Optional[str] = None
    required_skills: List[str] = []
    preferred_skills: List[str] = []
    responsibilities: List[str] = []
    technologies: List[str] = []
    domain_knowledge: List[str] = []
    keywords: List[str] = []

class JobResponse(BaseModel):
    id: int
    user_id: int
    title: str
    company: Optional[str] = None
    location: Optional[str] = None
    source_type: str
    required_skills_count: int = 0
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class JobDetailResponse(BaseModel):
    id: int
    user_id: int
    title: str
    company: Optional[str] = None
    location: Optional[str] = None
    source_type: str
    raw_text: str
    experience_requirements: Optional[str] = None
    education_requirements: Optional[str] = None
    required_skills: List[str] = []
    preferred_skills: List[str] = []
    responsibilities: List[str] = []
    technologies: List[str] = []
    domain_knowledge: List[str] = []
    keywords: List[str] = []
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
