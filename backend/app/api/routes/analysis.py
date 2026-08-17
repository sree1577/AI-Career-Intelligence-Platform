from typing import List, Dict, Any
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from backend.app.core.database import get_db
from backend.app.core.security import get_current_user
from backend.app.models.user import User
from backend.app.models.analysis import Analysis
from backend.app.schemas.analysis import AnalysisRequest, AnalysisResponse, AnalysisDetailResponse
from backend.app.services.analysis_service import AnalysisService
from backend.app.ai.factory import get_ai_provider

router = APIRouter(prefix="/analysis", tags=["Career Analysis"])

@router.post("", response_model=AnalysisDetailResponse, status_code=status.HTTP_201_CREATED)
async def run_analysis(
    req: AnalysisRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    analysis = await AnalysisService.create_analysis(
        db=db,
        user_id=current_user.id,
        resume_id=req.resume_id,
        job_description_id=req.job_description_id
    )
    return AnalysisService.get_analysis_detail(db=db, analysis_id=analysis.id, user_id=current_user.id)

@router.get("", response_model=List[AnalysisResponse])
def get_analyses(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return AnalysisService.get_user_analyses(db=db, user_id=current_user.id)

@router.get("/{analysis_id}", response_model=AnalysisDetailResponse)
def get_analysis_detail(
    analysis_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return AnalysisService.get_analysis_detail(db=db, analysis_id=analysis_id, user_id=current_user.id)

@router.get("/{analysis_id}/match")
def get_match_breakdown(
    analysis_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    detail = AnalysisService.get_analysis_detail(db=db, analysis_id=analysis_id, user_id=current_user.id)
    return {
        "overall_match_score": detail["overall_match_score"],
        "ats_score": detail["ats_score"],
        "technical_skill_score": detail["technical_skill_score"],
        "experience_score": detail["experience_score"],
        "education_score": detail["education_score"],
        "projects_score": detail["projects_score"],
        "keywords_score": detail["keywords_score"],
        "responsibilities_score": detail["responsibilities_score"],
        "score_explanations": detail["score_explanations"]
    }

@router.get("/{analysis_id}/skills")
def get_skills_breakdown(
    analysis_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    detail = AnalysisService.get_analysis_detail(db=db, analysis_id=analysis_id, user_id=current_user.id)
    return {
        "strong_matches": detail["strong_matches"],
        "partial_matches": detail["partial_matches"],
        "missing_skills": detail["missing_skills"],
        "skill_gaps": detail["skill_gaps"]
    }

@router.get("/{analysis_id}/recommendations")
def get_recommendations(
    analysis_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    detail = AnalysisService.get_analysis_detail(db=db, analysis_id=analysis_id, user_id=current_user.id)
    return {
        "strengths": detail["resume_strengths"],
        "weaknesses": detail["resume_weaknesses"],
        "quality_metrics": detail["quality_metrics"],
        "recommendations": detail["recommendations"]
    }

@router.post("/{analysis_id}/optimize-resume")
async def generate_custom_optimization(
    analysis_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    analysis = db.query(Analysis).filter(Analysis.id == analysis_id, Analysis.user_id == current_user.id).first()
    if not analysis:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Analysis not found.")
    
    resume_dict = {
        "summary": analysis.resume.parsed_summary if analysis.resume else "",
        "experience": analysis.resume.parsed_experience if analysis.resume else [],
        "skills": analysis.resume.parsed_skills if analysis.resume else []
    }
    jd_dict = {
        "title": analysis.job_description.title if analysis.job_description else "Software Engineer",
        "required_skills": analysis.job_description.required_skills if analysis.job_description else []
    }
    analysis_dict = {
        "strong_matches": analysis.strong_matches or [],
        "missing_skills": analysis.missing_skills or []
    }

    ai_provider = get_ai_provider()
    sections = await ai_provider.generate_optimized_resume(resume_dict, jd_dict, analysis_dict)
    return {"sections": sections, "safety_guarantee": "Zero fabrication rule strictly enforced."}

@router.delete("/{analysis_id}")
def delete_analysis(
    analysis_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    AnalysisService.delete_analysis(db=db, analysis_id=analysis_id, user_id=current_user.id)
    return {"message": "Analysis deleted successfully."}

