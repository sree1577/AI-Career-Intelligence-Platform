from abc import ABC, abstractmethod
from typing import Dict, Any, List, Optional

class AIProvider(ABC):
    @abstractmethod
    async def analyze_resume_and_jd(
        self,
        resume_data: Dict[str, Any],
        jd_data: Dict[str, Any],
        user_profile: Optional[Dict[str, Any]] = None
    ) -> Dict[str, Any]:
        """Runs the deep comparison and scoring between Resume and JD."""
        pass

    @abstractmethod
    async def generate_optimized_resume(
        self,
        resume_data: Dict[str, Any],
        jd_data: Dict[str, Any],
        analysis_data: Dict[str, Any]
    ) -> List[Dict[str, Any]]:
        """Generates job-optimized resume sections without fabricating experience."""
        pass

    @abstractmethod
    async def generate_career_roadmap(
        self,
        resume_data: Dict[str, Any],
        jd_data: Dict[str, Any],
        missing_skills: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """Generates personalized multi-week career learning roadmap."""
        pass

    @abstractmethod
    async def generate_interview_questions(
        self,
        resume_data: Dict[str, Any],
        jd_data: Dict[str, Any],
        analysis_data: Dict[str, Any]
    ) -> List[Dict[str, Any]]:
        """Generates targeted interview questions across categories & difficulty."""
        pass

    @abstractmethod
    async def career_coach_chat(
        self,
        messages: List[Dict[str, str]],
        context: Dict[str, Any]
    ) -> Dict[str, Any]:
        """Answers career coaching queries grounded in candidate's specific analysis."""
        pass
