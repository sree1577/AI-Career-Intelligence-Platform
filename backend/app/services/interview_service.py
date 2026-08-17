from typing import List, Optional
from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from backend.app.models.interview import InterviewSession, InterviewQuestion
from backend.app.models.analysis import Analysis
from backend.app.schemas.interview import QuestionAnswerUpdate
from backend.app.ai.factory import get_ai_provider

class InterviewService:
    @staticmethod
    def get_user_sessions(db: Session, user_id: int) -> List[InterviewSession]:
        return db.query(InterviewSession).filter(InterviewSession.user_id == user_id).order_by(InterviewSession.created_at.desc()).all()

    @staticmethod
    def get_session_by_id(db: Session, session_id: int, user_id: int) -> InterviewSession:
        session = db.query(InterviewSession).filter(InterviewSession.id == session_id, InterviewSession.user_id == user_id).first()
        if not session:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Interview session not found.")
        return session

    @staticmethod
    def update_question_answer(db: Session, question_id: int, user_id: int, update_data: QuestionAnswerUpdate) -> InterviewQuestion:
        question = db.query(InterviewQuestion).join(InterviewSession).filter(
            InterviewQuestion.id == question_id,
            InterviewSession.user_id == user_id
        ).first()
        if not question:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Interview question not found.")

        if update_data.user_answer is not None:
            question.user_answer = update_data.user_answer
            question.is_practiced = True
        if update_data.is_bookmarked is not None:
            question.is_bookmarked = update_data.is_bookmarked
        if update_data.is_practiced is not None:
            question.is_practiced = update_data.is_practiced

        db.commit()
        db.refresh(question)
        return question

    @staticmethod
    async def generate_for_analysis(db: Session, analysis_id: int, user_id: int) -> InterviewSession:
        analysis = db.query(Analysis).filter(Analysis.id == analysis_id, Analysis.user_id == user_id).first()
        if not analysis:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Analysis not found.")

        resume_dict = {"skills": analysis.resume.parsed_skills if analysis.resume else []}
        jd_dict = {
            "title": analysis.job_description.title if analysis.job_description else "Software Engineer",
            "company": analysis.job_description.company if analysis.job_description else "Company"
        }
        
        ai_provider = get_ai_provider()
        analysis_dict = {
            "strong_matches": analysis.strong_matches or [],
            "missing_skills": analysis.missing_skills or []
        }
        questions_data = await ai_provider.generate_interview_questions(resume_dict, jd_dict, analysis_dict)

        session = InterviewSession(
            user_id=user_id,
            analysis_id=analysis.id,
            title=f"Technical & Behavioral Prep: {jd_dict['title']} at {jd_dict['company']}",
            target_role=jd_dict["title"],
            company=jd_dict["company"],
            total_questions=len(questions_data)
        )
        db.add(session)
        db.flush()

        for q in questions_data:
            iq = InterviewQuestion(
                session_id=session.id,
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
        db.refresh(session)
        return session
