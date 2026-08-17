from pathlib import Path
from typing import List, Optional
from sqlalchemy.orm import Session
from fastapi import UploadFile, HTTPException, status
from backend.app.models.resume import Resume, Skill, ResumeSkill
from backend.app.parsers.document_parser import DocumentParser
from backend.app.parsers.resume_parser import ResumeParser
from backend.app.schemas.resume import ResumeUpdate
from backend.app.storage.local_storage import storage_provider
from backend.app.core.config import settings

class ResumeService:
    @staticmethod
    async def create_from_file(
        db: Session,
        user_id: int,
        file: UploadFile,
        title: Optional[str] = None
    ) -> Resume:
        # Validate extension
        filename = file.filename or "resume.pdf"
        ext = Path(filename).suffix.lower()
        if ext not in settings.ALLOWED_EXTENSIONS:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Unsupported file format '{ext}'. Only PDF and DOCX files are supported."
            )

        content = await file.read()
        if len(content) > settings.MAX_UPLOAD_SIZE_MB * 1024 * 1024:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"File exceeds maximum allowed size of {settings.MAX_UPLOAD_SIZE_MB}MB."
            )

        # Save to local storage
        stored_path = await storage_provider.save_file(content, filename, subfolder="resumes")

        # Extract text
        raw_text = DocumentParser.extract_text(content, filename)
        if not raw_text or len(raw_text.strip()) < 20:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Unable to extract readable text from document. Please ensure the file is not scanned/empty."
            )

        # Parse structured data
        parsed = ResumeParser.parse(raw_text)

        resume = Resume(
            user_id=user_id,
            title=title or Path(filename).stem,
            file_name=filename,
            file_path=stored_path,
            file_type=ext.replace(".", ""),
            raw_text=raw_text,
            parsed_name=parsed.get("name"),
            parsed_contact=parsed.get("contact", {}),
            parsed_summary=parsed.get("summary"),
            parsed_education=parsed.get("education", []),
            parsed_experience=parsed.get("experience", []),
            parsed_projects=parsed.get("projects", []),
            parsed_skills=parsed.get("skills", []),
            parsed_certifications=parsed.get("certifications", []),
            parsed_achievements=parsed.get("achievements", []),
            parsed_languages=parsed.get("languages", [])
        )
        db.add(resume)
        db.flush()

        # Link skills
        for skill_item in parsed.get("skills", []):
            s_name = skill_item.get("name") if isinstance(skill_item, dict) else str(skill_item)
            if not s_name:
                continue
            skill_obj = db.query(Skill).filter(Skill.name.ilike(s_name)).first()
            if not skill_obj:
                skill_obj = Skill(name=s_name, category=skill_item.get("category", "Technical") if isinstance(skill_item, dict) else "Technical")
                db.add(skill_obj)
                db.flush()

            resume_skill = ResumeSkill(
                resume_id=resume.id,
                skill_id=skill_obj.id,
                confidence_score=skill_item.get("confidence", 1.0) if isinstance(skill_item, dict) else 1.0,
                context_found=f"Extracted from {resume.file_name}"
            )
            db.add(resume_skill)

        db.commit()
        db.refresh(resume)
        return resume

    @staticmethod
    def create_from_text(
        db: Session,
        user_id: int,
        raw_text: str,
        title: str = "My Resume (Pasted)"
    ) -> Resume:
        if not raw_text or len(raw_text.strip()) < 20:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Resume text is too short. Please provide comprehensive resume content."
            )

        parsed = ResumeParser.parse(raw_text)

        resume = Resume(
            user_id=user_id,
            title=title,
            file_name="pasted_resume.txt",
            file_type="text",
            raw_text=raw_text,
            parsed_name=parsed.get("name"),
            parsed_contact=parsed.get("contact", {}),
            parsed_summary=parsed.get("summary"),
            parsed_education=parsed.get("education", []),
            parsed_experience=parsed.get("experience", []),
            parsed_projects=parsed.get("projects", []),
            parsed_skills=parsed.get("skills", []),
            parsed_certifications=parsed.get("certifications", []),
            parsed_achievements=parsed.get("achievements", []),
            parsed_languages=parsed.get("languages", [])
        )
        db.add(resume)
        db.flush()

        for skill_item in parsed.get("skills", []):
            s_name = skill_item.get("name") if isinstance(skill_item, dict) else str(skill_item)
            if not s_name:
                continue
            skill_obj = db.query(Skill).filter(Skill.name.ilike(s_name)).first()
            if not skill_obj:
                skill_obj = Skill(name=s_name, category=skill_item.get("category", "Technical") if isinstance(skill_item, dict) else "Technical")
                db.add(skill_obj)
                db.flush()

            resume_skill = ResumeSkill(
                resume_id=resume.id,
                skill_id=skill_obj.id,
                confidence_score=skill_item.get("confidence", 1.0) if isinstance(skill_item, dict) else 1.0
            )
            db.add(resume_skill)

        db.commit()
        db.refresh(resume)
        return resume

    @staticmethod
    def get_user_resumes(db: Session, user_id: int) -> List[Resume]:
        return db.query(Resume).filter(Resume.user_id == user_id).order_by(Resume.created_at.desc()).all()

    @staticmethod
    def get_resume_by_id(db: Session, resume_id: int, user_id: int) -> Resume:
        resume = db.query(Resume).filter(Resume.id == resume_id, Resume.user_id == user_id).first()
        if not resume:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Resume not found.")
        return resume

    @staticmethod
    def update_resume(
        db: Session,
        resume_id: int,
        user_id: int,
        update_data: ResumeUpdate
    ) -> Resume:
        resume = ResumeService.get_resume_by_id(db, resume_id, user_id)
        
        if update_data.title is not None:
            resume.title = update_data.title
        if update_data.parsed_name is not None:
            resume.parsed_name = update_data.parsed_name
        if update_data.parsed_contact is not None:
            resume.parsed_contact = update_data.parsed_contact
        if update_data.parsed_summary is not None:
            resume.parsed_summary = update_data.parsed_summary
        if update_data.parsed_education is not None:
            resume.parsed_education = update_data.parsed_education
        if update_data.parsed_experience is not None:
            resume.parsed_experience = update_data.parsed_experience
        if update_data.parsed_projects is not None:
            resume.parsed_projects = update_data.parsed_projects
        if update_data.parsed_certifications is not None:
            resume.parsed_certifications = update_data.parsed_certifications
        if update_data.parsed_achievements is not None:
            resume.parsed_achievements = update_data.parsed_achievements
        if update_data.parsed_languages is not None:
            resume.parsed_languages = update_data.parsed_languages

        if update_data.parsed_skills is not None:
            normalized_skills = []
            for s in update_data.parsed_skills:
                if isinstance(s, dict):
                    normalized_skills.append(s)
                elif isinstance(s, str) and s.strip():
                    normalized_skills.append({"name": s.strip(), "category": "Technical", "confidence": 1.0})
            resume.parsed_skills = normalized_skills

            # Re-sync resume_skills associations
            db.query(ResumeSkill).filter(ResumeSkill.resume_id == resume.id).delete()
            for skill_item in normalized_skills:
                s_name = skill_item.get("name") if isinstance(skill_item, dict) else str(skill_item)
                if not s_name:
                    continue
                skill_obj = db.query(Skill).filter(Skill.name.ilike(s_name.strip())).first()
                if not skill_obj:
                    skill_obj = Skill(name=s_name.strip(), category=skill_item.get("category", "Technical") if isinstance(skill_item, dict) else "Technical")
                    db.add(skill_obj)
                    db.flush()
                resume_skill = ResumeSkill(
                    resume_id=resume.id,
                    skill_id=skill_obj.id,
                    confidence_score=skill_item.get("confidence", 1.0) if isinstance(skill_item, dict) else 1.0
                )
                db.add(resume_skill)

        db.commit()
        db.refresh(resume)
        return resume

    @staticmethod
    def delete_resume(db: Session, resume_id: int, user_id: int) -> bool:
        resume = ResumeService.get_resume_by_id(db, resume_id, user_id)
        db.delete(resume)
        db.commit()
        return True
