from typing import List, Optional
from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from backend.app.models.roadmap import CareerRoadmap, RoadmapItem
from backend.app.models.analysis import Analysis
from backend.app.ai.factory import get_ai_provider

class RoadmapService:
    @staticmethod
    def get_user_roadmaps(db: Session, user_id: int) -> List[CareerRoadmap]:
        return db.query(CareerRoadmap).filter(CareerRoadmap.user_id == user_id).order_by(CareerRoadmap.created_at.desc()).all()

    @staticmethod
    def get_roadmap_by_id(db: Session, roadmap_id: int, user_id: int) -> CareerRoadmap:
        roadmap = db.query(CareerRoadmap).filter(CareerRoadmap.id == roadmap_id, CareerRoadmap.user_id == user_id).first()
        if not roadmap:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Career roadmap not found.")
        return roadmap

    @staticmethod
    def update_item_status(db: Session, item_id: int, user_id: int, new_status: str) -> RoadmapItem:
        item = db.query(RoadmapItem).join(CareerRoadmap).filter(RoadmapItem.id == item_id, CareerRoadmap.user_id == user_id).first()
        if not item:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Roadmap item not found.")
        
        if new_status not in ["Not Started", "In Progress", "Completed"]:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid status value.")

        item.status = new_status
        db.commit()
        db.refresh(item)
        return item

    @staticmethod
    async def generate_for_analysis(db: Session, analysis_id: int, user_id: int) -> CareerRoadmap:
        analysis = db.query(Analysis).filter(Analysis.id == analysis_id, Analysis.user_id == user_id).first()
        if not analysis:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Analysis not found.")

        resume_dict = {"skills": analysis.resume.parsed_skills if analysis.resume else []}
        jd_dict = {"title": analysis.job_description.title if analysis.job_description else "Software Engineer"}
        
        ai_provider = get_ai_provider()
        roadmap_data = await ai_provider.generate_career_roadmap(resume_dict, jd_dict, analysis.missing_skills or [])

        roadmap = CareerRoadmap(
            user_id=user_id,
            analysis_id=analysis.id,
            title=roadmap_data.get("title", "Custom Career Roadmap"),
            target_role=jd_dict["title"],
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

        db.commit()
        db.refresh(roadmap)
        return roadmap
