from typing import List, Optional, Dict, Any
from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from backend.app.models.user import User, Profile
from backend.app.models.resume import Resume
from backend.app.models.job import JobDescription
from backend.app.models.analysis import Analysis, SkillGap, ResumeRecommendation, ResumeOptimization
from backend.app.models.roadmap import CareerRoadmap, RoadmapItem
from backend.app.models.interview import InterviewSession, InterviewQuestion
from backend.app.ai.factory import get_ai_provider

class AnalysisService:
    @staticmethod
    async def create_analysis(
        db: Session,
        user_id: int,
        resume_id: int,
        job_description_id: int
    ) -> Analysis:
        resume = db.query(Resume).filter(Resume.id == resume_id, Resume.user_id == user_id).first()
        if not resume:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Resume not found or access denied.")

        jd = db.query(JobDescription).filter(JobDescription.id == job_description_id, JobDescription.user_id == user_id).first()
        if not jd:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job description not found or access denied.")

        profile = db.query(Profile).filter(Profile.user_id == user_id).first()
        profile_dict = {
            "headline": profile.headline if profile else None,
            "target_role": profile.target_role if profile else None,
            "experience_level": profile.experience_level if profile else None,
            "technical_skills": profile.technical_skills if profile else []
        }

        resume_dict = {
            "name": resume.parsed_name,
            "summary": resume.parsed_summary,
            "education": resume.parsed_education,
            "experience": resume.parsed_experience,
            "projects": resume.parsed_projects,
            "skills": resume.parsed_skills,
            "raw_text": resume.raw_text
        }

        jd_dict = {
            "title": jd.title,
            "company": jd.company,
            "experience_requirements": jd.experience_requirements,
            "education_requirements": jd.education_requirements,
            "required_skills": jd.required_skills,
            "preferred_skills": jd.preferred_skills,
            "responsibilities": jd.responsibilities,
            "keywords": jd.keywords,
            "raw_text": jd.raw_text
        }

        ai_provider = get_ai_provider()
        ai_result = await ai_provider.analyze_resume_and_jd(resume_dict, jd_dict, profile_dict)

        # Create Analysis record
        analysis = Analysis(
            user_id=user_id,
            resume_id=resume.id,
            job_description_id=jd.id,
            overall_match_score=ai_result.get("overall_match_score", 75.0),
            ats_score=ai_result.get("ats_score", 78.0),
            technical_skill_score=ai_result.get("technical_skill_score", 75.0),
            experience_score=ai_result.get("experience_score", 70.0),
            education_score=ai_result.get("education_score", 90.0),
            projects_score=ai_result.get("projects_score", 80.0),
            keywords_score=ai_result.get("keywords_score", 75.0),
            responsibilities_score=ai_result.get("responsibilities_score", 75.0),
            interview_readiness_score=ai_result.get("interview_readiness_score", 70.0),
            score_explanations=ai_result.get("score_explanations", {}),
            resume_strengths=ai_result.get("resume_strengths", []),
            resume_weaknesses=ai_result.get("resume_weaknesses", []),
            quality_metrics=ai_result.get("quality_metrics", {}),
            strong_matches=ai_result.get("strong_matches", []),
            partial_matches=ai_result.get("partial_matches", []),
            missing_skills=ai_result.get("missing_skills", []),
            keyword_matches=ai_result.get("keyword_matches", []),
            responsibility_alignments=ai_result.get("responsibility_alignments", []),
            provider_used=ai_result.get("provider_used", "demo"),
            is_demo=ai_result.get("is_demo", 1)
        )
        db.add(analysis)
        db.flush()

        # Populate SkillGap table
        for item in ai_result.get("strong_matches", []):
            sg = SkillGap(
                analysis_id=analysis.id,
                skill_name=item.get("skill"),
                category="Technical",
                status="strong",
                requirement_type="Required",
                current_evidence=item.get("resume_evidence"),
                priority=item.get("importance", "High"),
                recommendation="Strong match. Emphasize depth and business impact in interviews."
            )
            db.add(sg)

        for item in ai_result.get("partial_matches", []):
            sg = SkillGap(
                analysis_id=analysis.id,
                skill_name=item.get("skill"),
                category="Technical",
                status="partial",
                requirement_type="Required",
                current_evidence=item.get("resume_evidence"),
                priority="Medium",
                recommendation=item.get("recommendation", "Deepen practical implementation and add specific project bullets.")
            )
            db.add(sg)

        for item in ai_result.get("missing_skills", []):
            sg = SkillGap(
                analysis_id=analysis.id,
                skill_name=item.get("skill"),
                category="Technical",
                status="missing",
                requirement_type="Required" if item.get("is_required", True) else "Preferred",
                current_evidence="Not found or not sufficiently evidenced in the provided resume.",
                priority=item.get("priority", "High"),
                recommendation=item.get("recommendation", "Acquire core proficiency and demonstrate with a portfolio project.")
            )
            db.add(sg)

        # Populate Recommendations
        for rec in ai_result.get("recommendations", []):
            r_obj = ResumeRecommendation(
                analysis_id=analysis.id,
                category=rec.get("category", "Content"),
                current_issue=rec.get("current_issue", ""),
                why_it_matters=rec.get("why_it_matters", ""),
                recommended_change=rec.get("recommended_change", ""),
                impact_level=rec.get("impact_level", "High"),
                before_example=rec.get("before_example"),
                after_example=rec.get("after_example")
            )
            db.add(r_obj)

        # Generate Initial Resume Optimization
        opt_sections = await ai_provider.generate_optimized_resume(resume_dict, jd_dict, ai_result)
        for sec in opt_sections:
            opt_obj = ResumeOptimization(
                analysis_id=analysis.id,
                section_name=sec.get("section_name", "General"),
                original_content=sec.get("original_content", ""),
                optimized_content=sec.get("optimized_content", ""),
                changes_made=sec.get("changes_made", []),
                safety_notes=sec.get("safety_notes", "Zero fabrication guarantee. Strictly restyled existing experience.")
            )
            db.add(opt_obj)

        # Generate Roadmap
        roadmap_data = await ai_provider.generate_career_roadmap(resume_dict, jd_dict, ai_result.get("missing_skills", []))
        roadmap = CareerRoadmap(
            user_id=user_id,
            analysis_id=analysis.id,
            title=roadmap_data.get("title", f"Career Roadmap for {jd.title}"),
            target_role=jd.title,
            total_weeks=roadmap_data.get("total_weeks", 6),
            summary=roadmap_data.get("summary")
        )
        db.add(roadmap)
        db.flush()

        for item in roadmap_data.get("items", []):
            r_item = RoadmapItem(
                roadmap_id=roadmap.id,
                week_number=item.get("week_number", 1),
                skill_or_topic=item.get("skill_or_topic"),
                priority=item.get("priority", "High"),
                reason=item.get("reason"),
                prerequisites=item.get("prerequisites", []),
                learning_resources=item.get("learning_resources", []),
                status="Not Started",
                actionable_project=item.get("actionable_project")
            )
            db.add(r_item)

        # Generate Interview Session
        interview_qs = await ai_provider.generate_interview_questions(resume_dict, jd_dict, ai_result)
        interview_session = InterviewSession(
            user_id=user_id,
            analysis_id=analysis.id,
            title=f"Technical & Behavioral Prep: {jd.title} at {jd.company}",
            target_role=jd.title,
            company=jd.company,
            total_questions=len(interview_qs)
        )
        db.add(interview_session)
        db.flush()

        for q in interview_qs:
            iq = InterviewQuestion(
                session_id=interview_session.id,
                category=q.get("category", "Technical"),
                difficulty=q.get("difficulty", "Intermediate"),
                question=q.get("question"),
                context_source=q.get("context_source"),
                what_interviewer_looks_for=q.get("what_interviewer_looks_for"),
                suggested_answer_framework=q.get("suggested_answer_framework"),
                sample_answer=q.get("sample_answer")
            )
            db.add(iq)

        db.commit()
        db.refresh(analysis)
        return analysis

    @staticmethod
    def get_user_analyses(db: Session, user_id: int) -> List[Dict[str, Any]]:
        analyses = db.query(Analysis).filter(Analysis.user_id == user_id).order_by(Analysis.created_at.desc()).all()
        results = []
        for a in analyses:
            results.append({
                "id": a.id,
                "user_id": a.user_id,
                "resume_id": a.resume_id,
                "job_description_id": a.job_description_id,
                "overall_match_score": a.overall_match_score,
                "ats_score": a.ats_score,
                "technical_skill_score": a.technical_skill_score,
                "experience_score": a.experience_score,
                "education_score": a.education_score,
                "projects_score": a.projects_score,
                "keywords_score": a.keywords_score,
                "responsibilities_score": a.responsibilities_score,
                "interview_readiness_score": a.interview_readiness_score,
                "resume_title": a.resume.title if a.resume else "Resume",
                "job_title": a.job_description.title if a.job_description else "Job",
                "company": a.job_description.company if a.job_description else "",
                "is_demo": a.is_demo,
                "created_at": a.created_at
            })
        return results

    @staticmethod
    def get_analysis_detail(db: Session, analysis_id: int, user_id: int) -> Dict[str, Any]:
        analysis = db.query(Analysis).filter(Analysis.id == analysis_id, Analysis.user_id == user_id).first()
        if not analysis:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Analysis not found.")
        
        return {
            "id": analysis.id,
            "user_id": analysis.user_id,
            "resume_id": analysis.resume_id,
            "job_description_id": analysis.job_description_id,
            "resume_title": analysis.resume.title if analysis.resume else "Resume",
            "job_title": analysis.job_description.title if analysis.job_description else "Job",
            "company": analysis.job_description.company if analysis.job_description else "",
            "provider_used": analysis.provider_used,
            "is_demo": analysis.is_demo,
            "overall_match_score": analysis.overall_match_score,
            "ats_score": analysis.ats_score,
            "technical_skill_score": analysis.technical_skill_score,
            "experience_score": analysis.experience_score,
            "education_score": analysis.education_score,
            "projects_score": analysis.projects_score,
            "keywords_score": analysis.keywords_score,
            "responsibilities_score": analysis.responsibilities_score,
            "interview_readiness_score": analysis.interview_readiness_score,
            "score_explanations": analysis.score_explanations or {},
            "resume_strengths": analysis.resume_strengths or [],
            "resume_weaknesses": analysis.resume_weaknesses or [],
            "quality_metrics": analysis.quality_metrics or {},
            "strong_matches": analysis.strong_matches or [],
            "partial_matches": analysis.partial_matches or [],
            "missing_skills": analysis.missing_skills or [],
            "keyword_matches": analysis.keyword_matches or [],
            "responsibility_alignments": analysis.responsibility_alignments or [],
            "skill_gaps": [
                {
                    "id": sg.id,
                    "skill_name": sg.skill_name,
                    "category": sg.category,
                    "status": sg.status,
                    "requirement_type": sg.requirement_type,
                    "current_evidence": sg.current_evidence,
                    "priority": sg.priority,
                    "recommendation": sg.recommendation
                }
                for sg in (analysis.skill_gaps or [])
            ],
            "recommendations": [
                {
                    "id": r.id,
                    "category": r.category,
                    "current_issue": r.current_issue,
                    "why_it_matters": r.why_it_matters,
                    "recommended_change": r.recommended_change,
                    "impact_level": r.impact_level,
                    "before_example": r.before_example,
                    "after_example": r.after_example
                }
                for r in (analysis.recommendations or [])
            ],
            "optimizations": [
                {
                    "id": o.id,
                    "section_name": o.section_name,
                    "original_content": o.original_content,
                    "optimized_content": o.optimized_content,
                    "changes_made": o.changes_made,
                    "safety_notes": o.safety_notes
                }
                for o in (analysis.optimizations or [])
            ],
            "created_at": analysis.created_at,
            "updated_at": analysis.updated_at
        }

    @staticmethod
    def delete_analysis(db: Session, analysis_id: int, user_id: int) -> None:
        analysis = db.query(Analysis).filter(Analysis.id == analysis_id, Analysis.user_id == user_id).first()
        if not analysis:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Analysis not found.")
        db.delete(analysis)
        db.commit()
