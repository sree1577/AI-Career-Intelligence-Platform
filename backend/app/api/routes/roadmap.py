from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from backend.app.core.database import get_db
from backend.app.core.security import get_current_user
from backend.app.models.user import User
from backend.app.schemas.roadmap import CareerRoadmapResponse, RoadmapItemResponse, RoadmapItemUpdate, RoadmapGenerateRequest
from backend.app.services.roadmap_service import RoadmapService

router = APIRouter(prefix="/roadmap", tags=["Career Roadmap"])

@router.get("", response_model=List[CareerRoadmapResponse])
def get_roadmaps(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return RoadmapService.get_user_roadmaps(db=db, user_id=current_user.id)

@router.get("/{roadmap_id}", response_model=CareerRoadmapResponse)
def get_roadmap(
    roadmap_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return RoadmapService.get_roadmap_by_id(db=db, roadmap_id=roadmap_id, user_id=current_user.id)

@router.patch("/items/{item_id}", response_model=RoadmapItemResponse)
def update_item_status(
    item_id: int,
    status_update: RoadmapItemUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return RoadmapService.update_item_status(
        db=db,
        item_id=item_id,
        user_id=current_user.id,
        new_status=status_update.status
    )

@router.post("/generate", response_model=CareerRoadmapResponse, status_code=status.HTTP_201_CREATED)
async def generate_roadmap(
    req: RoadmapGenerateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return await RoadmapService.generate_for_analysis(
        db=db,
        analysis_id=req.analysis_id,
        user_id=current_user.id
    )
