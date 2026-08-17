from typing import List, Optional, Dict, Any
from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from backend.app.models.chat import ChatSession, ChatMessage
from backend.app.models.analysis import Analysis
from backend.app.models.user import Profile
from backend.app.ai.factory import get_ai_provider

class CareerCoachService:
    @staticmethod
    def get_or_create_session(db: Session, user_id: int, analysis_id: Optional[int] = None) -> ChatSession:
        if analysis_id:
            session = db.query(ChatSession).filter(
                ChatSession.user_id == user_id,
                ChatSession.analysis_id == analysis_id
            ).first()
        else:
            session = db.query(ChatSession).filter(
                ChatSession.user_id == user_id,
                ChatSession.analysis_id.is_(None)
            ).first()

        if not session:
            # Create initial welcome message
            session = ChatSession(
                user_id=user_id,
                analysis_id=analysis_id,
                title="Career Strategy & Advice Session"
            )
            db.add(session)
            db.flush()

            welcome_msg = ChatMessage(
                session_id=session.id,
                role="assistant",
                content="Hello! I am your AI Career Intelligence Coach. I analyze your profile, resume, target job descriptions, skill gaps, and interview readiness to give you personalized, actionable career guidance. What would you like to explore today?",
                citations=[],
                suggested_followups=[
                    "What is stopping me from matching this job?",
                    "What should I learn first?",
                    "How can I improve my resume for this JD?",
                    "Am I ready to apply?"
                ]
            )
            db.add(welcome_msg)
            db.commit()
            db.refresh(session)

        return session

    @staticmethod
    def get_session_by_id(db: Session, session_id: int, user_id: int) -> ChatSession:
        session = db.query(ChatSession).filter(ChatSession.id == session_id, ChatSession.user_id == user_id).first()
        if not session:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Chat session not found.")
        return session

    @staticmethod
    async def send_message(db: Session, session_id: int, user_id: int, user_content: str) -> ChatMessage:
        session = db.query(ChatSession).filter(ChatSession.id == session_id, ChatSession.user_id == user_id).first()
        if not session:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Chat session not found.")

        # Save user message
        user_msg = ChatMessage(
            session_id=session.id,
            role="user",
            content=user_content
        )
        db.add(user_msg)
        db.commit()

        # Build context
        profile = db.query(Profile).filter(Profile.user_id == user_id).first()
        context = {
            "profile": {
                "headline": profile.headline if profile else None,
                "target_role": profile.target_role if profile else None,
                "technical_skills": profile.technical_skills if profile else []
            }
        }

        if session.analysis_id:
            analysis = db.query(Analysis).filter(Analysis.id == session.analysis_id).first()
            if analysis:
                context["analysis"] = {
                    "overall_match_score": analysis.overall_match_score,
                    "ats_score": analysis.ats_score,
                    "technical_skill_score": analysis.technical_skill_score,
                    "responsibilities_score": analysis.responsibilities_score,
                    "strong_matches": analysis.strong_matches or [],
                    "missing_skills": analysis.missing_skills or [],
                    "partial_matches": analysis.partial_matches or []
                }
                if analysis.job_description:
                    context["job"] = {
                        "title": analysis.job_description.title,
                        "company": analysis.job_description.company
                    }
                if analysis.resume:
                    context["resume"] = {
                        "title": analysis.resume.title,
                        "skills": analysis.resume.parsed_skills
                    }

        # Gather history
        all_msgs = db.query(ChatMessage).filter(ChatMessage.session_id == session.id).order_by(ChatMessage.created_at.asc()).all()
        msg_history = [{"role": m.role, "content": m.content} for m in all_msgs]

        ai_provider = get_ai_provider()
        ai_response = await ai_provider.career_coach_chat(msg_history, context)

        assistant_msg = ChatMessage(
            session_id=session.id,
            role="assistant",
            content=ai_response.get("content", "I am analyzing your career trajectory."),
            citations=ai_response.get("citations", []),
            suggested_followups=ai_response.get("suggested_followups", [])
        )
        db.add(assistant_msg)
        db.commit()
        db.refresh(assistant_msg)
        return assistant_msg

    @staticmethod
    def delete_session(db: Session, session_id: int, user_id: int) -> None:
        session = db.query(ChatSession).filter(ChatSession.id == session_id, ChatSession.user_id == user_id).first()
        if not session:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Chat session not found.")
        db.delete(session)
        db.commit()

