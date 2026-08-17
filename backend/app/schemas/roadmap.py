from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel

class RoadmapItemUpdate(BaseModel):
    status: str # Not Started, In Progress, Completed

class RoadmapItemResponse(BaseModel):
    id: int
    roadmap_id: int
    week_number: int
    skill_or_topic: str
    priority: str
    reason: str
    prerequisites: List[str] = []
    learning_resources: List[str] = []
    status: str
    actionable_project: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class CareerRoadmapResponse(BaseModel):
    id: int
    user_id: int
    analysis_id: Optional[int] = None
    title: str
    target_role: Optional[str] = None
    total_weeks: int
    summary: Optional[str] = None
    items: List[RoadmapItemResponse] = []
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class RoadmapGenerateRequest(BaseModel):
    analysis_id: int
