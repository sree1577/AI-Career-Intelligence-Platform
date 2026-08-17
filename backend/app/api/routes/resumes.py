from typing import List, Optional
from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException, status
from sqlalchemy.orm import Session
from backend.app.core.database import get_db
from backend.app.core.security import get_current_user
from backend.app.models.user import User
from backend.app.schemas.resume import ResumeCreate, ResumeUpdate, ResumeResponse, ResumeDetailResponse
from backend.app.services.resume_service import ResumeService

router = APIRouter(prefix="/resumes", tags=["Resumes"])

@router.post("", response_model=ResumeDetailResponse, status_code=status.HTTP_201_CREATED)
def create_resume_from_text(
    resume_in: ResumeCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return ResumeService.create_from_text(
        db=db,
        user_id=current_user.id,
        raw_text=resume_in.raw_text or "",
        title=resume_in.title or "My Resume"
    )

@router.post("/upload", response_model=ResumeDetailResponse, status_code=status.HTTP_201_CREATED)
async def upload_resume_file(
    file: UploadFile = File(...),
    title: Optional[str] = Form(None),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return await ResumeService.create_from_file(
        db=db,
        user_id=current_user.id,
        file=file,
        title=title
    )

@router.get("", response_model=List[ResumeResponse])
def get_resumes(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    resumes = ResumeService.get_user_resumes(db=db, user_id=current_user.id)
    return [
        {
            "id": r.id,
            "user_id": r.user_id,
            "title": r.title,
            "file_name": r.file_name,
            "file_type": r.file_type,
            "parsed_name": r.parsed_name,
            "parsed_summary": r.parsed_summary,
            "skills_count": len(r.parsed_skills or []),
            "experience_count": len(r.parsed_experience or []),
            "created_at": r.created_at,
            "updated_at": r.updated_at
        }
        for r in resumes
    ]

@router.get("/{resume_id}", response_model=ResumeDetailResponse)
def get_resume(
    resume_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return ResumeService.get_resume_by_id(db=db, resume_id=resume_id, user_id=current_user.id)

@router.put("/{resume_id}", response_model=ResumeDetailResponse)
def update_resume(
    resume_id: int,
    update_data: ResumeUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return ResumeService.update_resume(
        db=db,
        resume_id=resume_id,
        user_id=current_user.id,
        update_data=update_data
    )

@router.delete("/{resume_id}")
def delete_resume(
    resume_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    ResumeService.delete_resume(db=db, resume_id=resume_id, user_id=current_user.id)
    return {"message": "Resume deleted successfully."}
