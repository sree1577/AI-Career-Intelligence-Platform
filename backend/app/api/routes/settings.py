from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, Dict, Any

from backend.app.core.database import get_db
from backend.app.core.config import settings
from backend.app.core.security import get_current_user
from backend.app.models.user import User
from backend.app.models.user import Profile

router = APIRouter(prefix="/settings", tags=["Settings"])

class SystemSettingsSchema(BaseModel):
    theme: Optional[str] = "obsidian"
    ai_provider: Optional[str] = "demo"
    ai_api_key: Optional[str] = ""
    email_notifications: Optional[bool] = True
    auto_roadmap_generation: Optional[bool] = True

@router.get("", response_model=Dict[str, Any])
def get_user_settings(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    profile = db.query(Profile).filter(Profile.user_id == current_user.id).first()
    
    # Defaults
    theme = "obsidian"
    ai_provider = settings.AI_PROVIDER
    
    return {
        "theme": theme,
        "ai_provider": ai_provider,
        "ai_api_key_set": bool(settings.AI_API_KEY),
        "demo_mode": settings.DEMO_MODE,
        "email_notifications": True,
        "auto_roadmap_generation": True,
        "database_type": "SQLite (Local Dev)" if "sqlite" in settings.DATABASE_URL else "PostgreSQL (Production)",
        "upload_dir": settings.UPLOAD_DIR
    }

@router.put("", response_model=Dict[str, Any])
def update_user_settings(
    payload: SystemSettingsSchema,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if payload.ai_provider:
        settings.AI_PROVIDER = payload.ai_provider
    if payload.ai_api_key is not None:
        settings.AI_API_KEY = payload.ai_api_key

    return {
        "status": "success",
        "message": "Settings updated successfully.",
        "theme": payload.theme or "obsidian",
        "ai_provider": settings.AI_PROVIDER,
        "ai_api_key_set": bool(settings.AI_API_KEY),
        "demo_mode": settings.DEMO_MODE,
    }
