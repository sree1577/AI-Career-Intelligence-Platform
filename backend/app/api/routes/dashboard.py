from typing import Dict, Any, List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.app.core.database import get_db
from backend.app.core.security import get_current_user
from backend.app.models.user import User
from backend.app.models.resume import Resume
from backend.app.models.job import JobDescription
from backend.app.models.analysis import Analysis
from backend.app.services.analysis_service import AnalysisService

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])

@router.get("")
def get_dashboard_data(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
) -> Dict[str, Any]:
    # Fetch recent analyses
    analyses = AnalysisService.get_user_analyses(db, current_user.id)
    latest_analysis = None
    latest_detail = None
    if analyses:
        latest_analysis = analyses[0]
        latest_detail = AnalysisService.get_analysis_detail(db, latest_analysis["id"], current_user.id)

    resumes_count = db.query(Resume).filter(Resume.user_id == current_user.id).count()
    jobs_count = db.query(JobDescription).filter(JobDescription.user_id == current_user.id).count()

    all_resumes = db.query(Resume).filter(Resume.user_id == current_user.id).order_by(Resume.created_at.desc()).all()
    all_jobs = db.query(JobDescription).filter(JobDescription.user_id == current_user.id).order_by(JobDescription.created_at.desc()).all()

    return {
        "user": {
            "id": current_user.id,
            "email": current_user.email,
            "full_name": current_user.full_name
        },
        "stats": {
            "total_resumes": resumes_count,
            "total_jobs": jobs_count,
            "total_analyses": len(analyses)
        },
        "active_analysis": latest_detail,
        "recent_analyses": analyses[:5],
        "available_resumes": [{"id": r.id, "title": r.title} for r in all_resumes],
        "available_jobs": [{"id": j.id, "title": j.title, "company": j.company} for j in all_jobs]
    }
