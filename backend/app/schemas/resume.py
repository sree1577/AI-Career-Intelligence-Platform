from datetime import datetime
from typing import Optional, List, Dict, Any
from pydantic import BaseModel

class ResumeCreate(BaseModel):
    title: Optional[str] = "My Resume"
    raw_text: Optional[str] = None

class ResumeUpdate(BaseModel):
    title: Optional[str] = None
    parsed_name: Optional[str] = None
    parsed_contact: Optional[Dict[str, Any]] = None
    parsed_summary: Optional[str] = None
    parsed_education: Optional[List[Dict[str, Any]]] = None
    parsed_experience: Optional[List[Dict[str, Any]]] = None
    parsed_projects: Optional[List[Dict[str, Any]]] = None
    parsed_skills: Optional[List[Any]] = None
    parsed_certifications: Optional[List[Dict[str, Any]]] = None
    parsed_achievements: Optional[List[str]] = None
    parsed_languages: Optional[List[str]] = None

class ResumeParsedData(BaseModel):
    name: Optional[str] = None
    contact: Dict[str, Any] = {}
    summary: Optional[str] = None
    education: List[Dict[str, Any]] = []
    experience: List[Dict[str, Any]] = []
    projects: List[Dict[str, Any]] = []
    skills: List[Dict[str, Any]] = []
    certifications: List[Dict[str, Any]] = []
    achievements: List[str] = []
    languages: List[str] = []

class ResumeResponse(BaseModel):
    id: int
    user_id: int
    title: str
    file_name: Optional[str] = None
    file_type: Optional[str] = None
    parsed_name: Optional[str] = None
    parsed_summary: Optional[str] = None
    skills_count: int = 0
    experience_count: int = 0
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class ResumeDetailResponse(BaseModel):
    id: int
    user_id: int
    title: str
    file_name: Optional[str] = None
    file_type: Optional[str] = None
    raw_text: Optional[str] = None
    parsed_name: Optional[str] = None
    parsed_contact: Dict[str, Any] = {}
    parsed_summary: Optional[str] = None
    parsed_education: List[Dict[str, Any]] = []
    parsed_experience: List[Dict[str, Any]] = []
    parsed_projects: List[Dict[str, Any]] = []
    parsed_skills: List[Dict[str, Any]] = []
    parsed_certifications: List[Dict[str, Any]] = []
    parsed_achievements: List[str] = []
    parsed_languages: List[str] = []
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
