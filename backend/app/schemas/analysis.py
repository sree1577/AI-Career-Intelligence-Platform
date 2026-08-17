from datetime import datetime
from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field

class AnalysisRequest(BaseModel):
    resume_id: int
    job_description_id: int

class StrongMatchItem(BaseModel):
    skill: str
    resume_evidence: str
    importance: str = "High"

class PartialMatchItem(BaseModel):
    skill: str
    resume_evidence: str
    missing_depth: str
    recommendation: str

class MissingSkillItem(BaseModel):
    skill: str
    is_required: bool = True
    priority: str = "High" # High, Medium, Low
    recommendation: str

class KeywordMatchItem(BaseModel):
    keyword: str
    in_resume: bool
    frequency: int = 0
    importance: str = "High"

class ResponsibilityAlignmentItem(BaseModel):
    requirement: str
    resume_evidence: str
    alignment_status: str # Strong, Moderate, Weak, None
    explanation: str

class SkillGapSchema(BaseModel):
    id: Optional[int] = None
    skill_name: str
    category: str = "Technical"
    status: str # strong, partial, missing
    requirement_type: str = "Required" # Required, Preferred
    current_evidence: Optional[str] = None
    priority: str = "Medium"
    recommendation: str

    class Config:
        from_attributes = True

class RecommendationSchema(BaseModel):
    id: Optional[int] = None
    category: str # Content, Keywords, Experience, Projects, Formatting
    current_issue: str
    why_it_matters: str
    recommended_change: str
    impact_level: str = "High"
    before_example: Optional[str] = None
    after_example: Optional[str] = None

    class Config:
        from_attributes = True

class OptimizationSectionSchema(BaseModel):
    id: Optional[int] = None
    section_name: str # Summary, Experience, Projects, Skills
    original_content: str
    optimized_content: str
    changes_made: List[str] = []
    safety_notes: str = "Guaranteed 0% fabrication. Only genuine experience restyled."

    class Config:
        from_attributes = True

class AnalysisResponse(BaseModel):
    id: int
    user_id: int
    resume_id: int
    job_description_id: int
    overall_match_score: float
    ats_score: float
    technical_skill_score: float
    experience_score: float
    education_score: float
    projects_score: float
    keywords_score: float
    responsibilities_score: float
    interview_readiness_score: float
    
    resume_title: Optional[str] = None
    job_title: Optional[str] = None
    company: Optional[str] = None
    
    is_demo: int = 1
    created_at: datetime

    class Config:
        from_attributes = True

class AnalysisDetailResponse(BaseModel):
    id: int
    user_id: int
    resume_id: int
    job_description_id: int
    
    # Metadata
    resume_title: Optional[str] = None
    job_title: Optional[str] = None
    company: Optional[str] = None
    provider_used: str = "demo"
    is_demo: int = 1

    # Scores
    overall_match_score: float
    ats_score: float
    technical_skill_score: float
    experience_score: float
    education_score: float
    projects_score: float
    keywords_score: float
    responsibilities_score: float
    interview_readiness_score: float

    # Explanations
    score_explanations: Dict[str, Any] = {}
    
    # Resume Analysis
    resume_strengths: List[str] = []
    resume_weaknesses: List[str] = []
    quality_metrics: Dict[str, Any] = {}

    # Category Lists
    strong_matches: List[Dict[str, Any]] = []
    partial_matches: List[Dict[str, Any]] = []
    missing_skills: List[Dict[str, Any]] = []
    keyword_matches: List[Dict[str, Any]] = []
    responsibility_alignments: List[Dict[str, Any]] = []

    # Relational Items
    skill_gaps: List[SkillGapSchema] = []
    recommendations: List[RecommendationSchema] = []
    optimizations: List[OptimizationSectionSchema] = []

    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
