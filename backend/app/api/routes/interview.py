from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from backend.app.core.database import get_db
from backend.app.core.security import get_current_user
from backend.app.models.user import User
from backend.app.schemas.interview import (
    InterviewSessionResponse,
    InterviewQuestionResponse,
    QuestionAnswerUpdate,
    InterviewGenerateRequest
)
from backend.app.services.interview_service import InterviewService

router = APIRouter(prefix="/interviews", tags=["Interview Preparation"])

@router.get("", response_model=List[InterviewSessionResponse])
def get_interview_sessions(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return InterviewService.get_user_sessions(db=db, user_id=current_user.id)

@router.get("/{session_id}", response_model=InterviewSessionResponse)
def get_interview_session(
    session_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return InterviewService.get_session_by_id(db=db, session_id=session_id, user_id=current_user.id)

@router.patch("/questions/{question_id}", response_model=InterviewQuestionResponse)
def update_question_progress(
    question_id: int,
    update_data: QuestionAnswerUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return InterviewService.update_question_answer(
        db=db,
        question_id=question_id,
        user_id=current_user.id,
        update_data=update_data
    )

@router.post("/generate", response_model=InterviewSessionResponse, status_code=status.HTTP_201_CREATED)
async def generate_interview_session(
    req: InterviewGenerateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return await InterviewService.generate_for_analysis(
        db=db,
        analysis_id=req.analysis_id,
        user_id=current_user.id
    )
