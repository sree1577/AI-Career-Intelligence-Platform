from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from backend.app.core.database import get_db
from backend.app.core.security import get_current_user
from backend.app.models.user import User, Profile
from backend.app.schemas.profile import ProfileUpdate, ProfileResponse

router = APIRouter(prefix="/profile", tags=["User Profile"])

@router.get("", response_model=ProfileResponse)
def get_profile(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = db.query(Profile).filter(Profile.user_id == current_user.id).first()
    if not profile:
        profile = Profile(
            user_id=current_user.id,
            preferred_locations=[],
            technical_skills=[],
            soft_skills=[],
            updated_at=datetime.now(timezone.utc)
        )
        db.add(profile)
        db.commit()
        db.refresh(profile)
    
    # Ensure in-memory defaults if fields were stored as None
    if profile.preferred_locations is None:
        profile.preferred_locations = []
    if profile.technical_skills is None:
        profile.technical_skills = []
    if profile.soft_skills is None:
        profile.soft_skills = []

    return profile

@router.put("", response_model=ProfileResponse)
def update_profile(
    profile_in: ProfileUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    profile = db.query(Profile).filter(Profile.user_id == current_user.id).first()
    if not profile:
        profile = Profile(
            user_id=current_user.id,
            preferred_locations=[],
            technical_skills=[],
            soft_skills=[]
        )
        db.add(profile)

    update_data = profile_in.model_dump(exclude_unset=True)
    for field, val in update_data.items():
        setattr(profile, field, val)

    profile.updated_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(profile)

    if profile.preferred_locations is None:
        profile.preferred_locations = []
    if profile.technical_skills is None:
        profile.technical_skills = []
    if profile.soft_skills is None:
        profile.soft_skills = []

    return profile
