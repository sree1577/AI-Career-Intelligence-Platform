from pathlib import Path
from typing import List, Optional
from sqlalchemy.orm import Session
from fastapi import UploadFile, HTTPException, status
from backend.app.models.job import JobDescription, JobSkill
from backend.app.models.resume import Skill
from backend.app.parsers.document_parser import DocumentParser
from backend.app.parsers.jd_parser import JobDescriptionParser
from backend.app.storage.local_storage import storage_provider
from backend.app.schemas.job import JobCreate
from backend.app.core.config import settings

class JobDescriptionService:
    @staticmethod
    def create_from_text(db: Session, user_id: int, job_in: JobCreate) -> JobDescription:
        if not job_in.raw_text or len(job_in.raw_text.strip()) < 20:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Job description text is too short. Please provide the full job description."
            )

        parsed = JobDescriptionParser.parse(job_in.raw_text)

        jd = JobDescription(
            user_id=user_id,
            title=job_in.title or parsed.get("title", "Software Engineer"),
            company=job_in.company or parsed.get("company", "Hiring Company"),
            location=job_in.location or parsed.get("location", "Remote / Hybrid"),
            source_type="pasted",
            raw_text=job_in.raw_text,
            experience_requirements=parsed.get("experience_requirements"),
            education_requirements=parsed.get("education_requirements"),
            required_skills=parsed.get("required_skills", []),
            preferred_skills=parsed.get("preferred_skills", []),
            responsibilities=parsed.get("responsibilities", []),
            technologies=parsed.get("technologies", []),
            domain_knowledge=parsed.get("domain_knowledge", []),
            keywords=parsed.get("keywords", [])
        )
        db.add(jd)
        db.flush()

        # Link skills
        for skill_name in parsed.get("required_skills", []):
            skill_obj = db.query(Skill).filter(Skill.name.ilike(skill_name)).first()
            if not skill_obj:
                skill_obj = Skill(name=skill_name, category="Technical")
                db.add(skill_obj)
                db.flush()
            
            job_skill = JobSkill(job_id=jd.id, skill_id=skill_obj.id, is_required=True, importance_weight=8)
            db.add(job_skill)

        for skill_name in parsed.get("preferred_skills", []):
            skill_obj = db.query(Skill).filter(Skill.name.ilike(skill_name)).first()
            if not skill_obj:
                skill_obj = Skill(name=skill_name, category="Technical")
                db.add(skill_obj)
                db.flush()
            
            job_skill = JobSkill(job_id=jd.id, skill_id=skill_obj.id, is_required=False, importance_weight=5)
            db.add(job_skill)

        db.commit()
        db.refresh(jd)
        return jd

    @staticmethod
    async def create_from_file(
        db: Session,
        user_id: int,
        file: UploadFile,
        title: Optional[str] = None,
        company: Optional[str] = None
    ) -> JobDescription:
        filename = file.filename or "job_description.pdf"
        ext = Path(filename).suffix.lower()
        if ext not in settings.ALLOWED_EXTENSIONS:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Unsupported file format '{ext}'. Only PDF and DOCX files are supported."
            )

        content = await file.read()
        stored_path = await storage_provider.save_file(content, filename, subfolder="jobs")
        raw_text = DocumentParser.extract_text(content, filename)
        
        parsed = JobDescriptionParser.parse(raw_text)

        jd = JobDescription(
            user_id=user_id,
            title=title or parsed.get("title", "Software Engineer"),
            company=company or parsed.get("company", "Target Company"),
            location=parsed.get("location", "Remote / Hybrid"),
            source_type=ext.replace(".", ""),
            file_path=stored_path,
            raw_text=raw_text,
            experience_requirements=parsed.get("experience_requirements"),
            education_requirements=parsed.get("education_requirements"),
            required_skills=parsed.get("required_skills", []),
            preferred_skills=parsed.get("preferred_skills", []),
            responsibilities=parsed.get("responsibilities", []),
            technologies=parsed.get("technologies", []),
            domain_knowledge=parsed.get("domain_knowledge", []),
            keywords=parsed.get("keywords", [])
        )
        db.add(jd)
        db.flush()

        for skill_name in parsed.get("required_skills", []):
            skill_obj = db.query(Skill).filter(Skill.name.ilike(skill_name)).first()
            if not skill_obj:
                skill_obj = Skill(name=skill_name, category="Technical")
                db.add(skill_obj)
                db.flush()
            job_skill = JobSkill(job_id=jd.id, skill_id=skill_obj.id, is_required=True, importance_weight=8)
            db.add(job_skill)

        db.commit()
        db.refresh(jd)
        return jd

    @staticmethod
    def get_user_jobs(db: Session, user_id: int) -> List[JobDescription]:
        return db.query(JobDescription).filter(JobDescription.user_id == user_id).order_by(JobDescription.created_at.desc()).all()

    @staticmethod
    def get_job_by_id(db: Session, job_id: int, user_id: int) -> JobDescription:
        jd = db.query(JobDescription).filter(JobDescription.id == job_id, JobDescription.user_id == user_id).first()
        if not jd:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job description not found.")
        return jd

    @staticmethod
    def delete_job(db: Session, job_id: int, user_id: int) -> bool:
        jd = JobDescriptionService.get_job_by_id(db, job_id, user_id)
        db.delete(jd)
        db.commit()
        return True
