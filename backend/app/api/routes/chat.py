from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from backend.app.core.database import get_db
from backend.app.core.security import get_current_user
from backend.app.models.user import User
from backend.app.schemas.chat import (
    ChatMessageCreate,
    ChatMessageResponse,
    ChatSessionCreate,
    ChatSessionResponse
)
from backend.app.services.career_coach_service import CareerCoachService

router = APIRouter(prefix="/chat", tags=["AI Career Coach"])

@router.post("/sessions", response_model=ChatSessionResponse)
def get_or_create_session(
    body: Optional[ChatSessionCreate] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    analysis_id = body.analysis_id if body else None
    return CareerCoachService.get_or_create_session(
        db=db,
        user_id=current_user.id,
        analysis_id=analysis_id
    )

@router.get("/sessions/{session_id}", response_model=ChatSessionResponse)
def get_session(
    session_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return CareerCoachService.get_session_by_id(
        db=db,
        session_id=session_id,
        user_id=current_user.id
    )

@router.post("/sessions/{session_id}/messages", response_model=ChatMessageResponse)
async def send_message(
    session_id: int,
    msg_in: ChatMessageCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return await CareerCoachService.send_message(
        db=db,
        session_id=session_id,
        user_id=current_user.id,
        user_content=msg_in.content
    )

@router.get("/sessions", response_model=list[ChatSessionResponse])
def get_user_sessions(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    from backend.app.models.chat import ChatSession
    return db.query(ChatSession).filter(ChatSession.user_id == current_user.id).order_by(ChatSession.updated_at.desc()).all()


@router.delete("/sessions/{session_id}")
def delete_session(
    session_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    CareerCoachService.delete_session(db=db, session_id=session_id, user_id=current_user.id)
    return {"message": "Chat session deleted successfully."}
