from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel

class QuestionAnswerUpdate(BaseModel):
    user_answer: Optional[str] = None
    is_bookmarked: Optional[bool] = None
    is_practiced: Optional[bool] = None

class InterviewQuestionResponse(BaseModel):
    id: int
    session_id: int
    category: str
    difficulty: str
    question: str
    context_source: Optional[str] = None
    what_interviewer_looks_for: Optional[str] = None
    suggested_answer_framework: Optional[str] = None
    sample_answer: Optional[str] = None
    user_answer: Optional[str] = None
    is_bookmarked: bool
    is_practiced: bool
    created_at: datetime

    class Config:
        from_attributes = True

class InterviewSessionResponse(BaseModel):
    id: int
    user_id: int
    analysis_id: Optional[int] = None
    title: str
    target_role: Optional[str] = None
    company: Optional[str] = None
    total_questions: int
    questions: List[InterviewQuestionResponse] = []
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class InterviewGenerateRequest(BaseModel):
    analysis_id: int
