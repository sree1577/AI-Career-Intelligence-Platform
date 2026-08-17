from datetime import datetime
from typing import Optional, List, Dict, Any
from pydantic import BaseModel

class ChatMessageCreate(BaseModel):
    content: str

class ChatMessageResponse(BaseModel):
    id: int
    session_id: int
    role: str
    content: str
    citations: List[Dict[str, Any]] = []
    suggested_followups: List[str] = []
    created_at: datetime

    class Config:
        from_attributes = True

class ChatSessionCreate(BaseModel):
    analysis_id: Optional[int] = None
    title: Optional[str] = "Career Strategy & Advice Session"

class ChatSessionResponse(BaseModel):
    id: int
    user_id: int
    analysis_id: Optional[int] = None
    title: str
    messages: List[ChatMessageResponse] = []
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
