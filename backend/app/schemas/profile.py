from datetime import datetime, timezone
from typing import Optional, List, Any
from pydantic import BaseModel, field_validator
import json

class ProfileUpdate(BaseModel):
    headline: Optional[str] = None
    education: Optional[str] = None
    college: Optional[str] = None
    graduation_year: Optional[int] = None
    experience_level: Optional[str] = None
    target_role: Optional[str] = None
    preferred_locations: Optional[List[str]] = None
    career_goals: Optional[str] = None
    technical_skills: Optional[List[str]] = None
    soft_skills: Optional[List[str]] = None
    github_url: Optional[str] = None
    linkedin_url: Optional[str] = None
    portfolio_url: Optional[str] = None

class ProfileResponse(BaseModel):
    id: int
    user_id: int
    headline: Optional[str] = None
    education: Optional[str] = None
    college: Optional[str] = None
    graduation_year: Optional[int] = None
    experience_level: Optional[str] = None
    target_role: Optional[str] = None
    preferred_locations: Optional[List[str]] = None
    career_goals: Optional[str] = None
    technical_skills: Optional[List[str]] = None
    soft_skills: Optional[List[str]] = None
    github_url: Optional[str] = None
    linkedin_url: Optional[str] = None
    portfolio_url: Optional[str] = None
    updated_at: Optional[datetime] = None

    @field_validator("preferred_locations", "technical_skills", "soft_skills", mode="before")
    @classmethod
    def parse_json_list(cls, v: Any) -> Optional[List[str]]:
        if v is None:
            return []
        if isinstance(v, list):
            return [str(x) for x in v if x is not None]
        if isinstance(v, str):
            try:
                parsed = json.loads(v)
                if isinstance(parsed, list):
                    return [str(x) for x in parsed if x is not None]
            except Exception:
                return [s.strip() for s in v.split(",") if s.strip()]
        return []

    class Config:
        from_attributes = True
