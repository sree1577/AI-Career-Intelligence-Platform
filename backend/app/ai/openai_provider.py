import json
from typing import Dict, Any, List, Optional
from backend.app.ai.provider import AIProvider
from backend.app.ai.demo_provider import DemoProvider
from backend.app.core.config import settings

class OpenAIProvider(AIProvider):
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or settings.AI_API_KEY
        self.fallback = DemoProvider()
        self.client = None
        if self.api_key:
            try:
                from openai import OpenAI
                self.client = OpenAI(api_key=self.api_key)
            except Exception:
                self.client = None

    async def analyze_resume_and_jd(
        self,
        resume_data: Dict[str, Any],
        jd_data: Dict[str, Any],
        user_profile: Optional[Dict[str, Any]] = None
    ) -> Dict[str, Any]:
        if not self.client:
            return await self.fallback.analyze_resume_and_jd(resume_data, jd_data, user_profile)

        prompt = f"""
You are an expert ATS & AI Career Intelligence Engine. Analyze the following candidate Resume against the target Job Description (JD).
Candidate Profile: {json.dumps(user_profile or {})}
Structured Resume: {json.dumps(resume_data)}
Structured Job Description: {json.dumps(jd_data)}

Return ONLY valid JSON matching this exact structure:
{{
  "overall_match_score": 82.5,
  "ats_score": 84.0,
  "technical_skill_score": 88.0,
  "experience_score": 76.0,
  "education_score": 95.0,
  "projects_score": 85.0,
  "keywords_score": 79.0,
  "responsibilities_score": 81.0,
  "interview_readiness_score": 72.0,
  "score_explanations": {{
    "overall": "...",
    "technical_skills": "...",
    "experience": "...",
    "education": "...",
    "projects": "...",
    "keywords": "...",
    "responsibilities": "..."
  }},
  "resume_strengths": ["..."],
  "resume_weaknesses": ["..."],
  "quality_metrics": {{"action_verbs_score": 85, "quantifiable_metrics_score": 75, "formatting_score": 90, "relevance_depth_score": 82}},
  "strong_matches": [{{"skill": "...", "resume_evidence": "...", "importance": "High"}}],
  "partial_matches": [{{"skill": "...", "resume_evidence": "...", "missing_depth": "...", "recommendation": "..."}}],
  "missing_skills": [{{"skill": "...", "is_required": true, "priority": "High", "recommendation": "..."}}],
  "keyword_matches": [{{"keyword": "...", "in_resume": true, "frequency": 2, "importance": "High"}}],
  "responsibility_alignments": [{{"requirement": "...", "resume_evidence": "...", "alignment_status": "Strong", "explanation": "..."}}],
  "recommendations": [
    {{
      "category": "Experience",
      "current_issue": "...",
      "why_it_matters": "...",
      "recommended_change": "...",
      "impact_level": "High",
      "before_example": "...",
      "after_example": "..."
    }}
  ]
}}
"""
        try:
            response = self.client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                response_format={"type": "json_object"}
            )
            data = json.loads(response.choices[0].message.content)
            data["provider_used"] = "openai"
            data["is_demo"] = 0
            return data
        except Exception:
            return await self.fallback.analyze_resume_and_jd(resume_data, jd_data, user_profile)

    async def generate_optimized_resume(
        self,
        resume_data: Dict[str, Any],
        jd_data: Dict[str, Any],
        analysis_data: Dict[str, Any]
    ) -> List[Dict[str, Any]]:
        if not self.client:
            return await self.fallback.generate_optimized_resume(resume_data, jd_data, analysis_data)
        try:
            prompt = f"""
Optimize this candidate resume for: {jd_data.get('title')}.
SAFETY RULE: Strictly 0% fabrication.
Resume: {json.dumps(resume_data)}
JD: {json.dumps(jd_data)}
Return JSON list: [{{"section_name": "...", "original_content": "...", "optimized_content": "...", "changes_made": ["..."], "safety_notes": "..."}}]
"""
            response = self.client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                response_format={"type": "json_object"}
            )
            data = json.loads(response.choices[0].message.content)
            return data.get("optimizations", data) if isinstance(data, dict) else data
        except Exception:
            return await self.fallback.generate_optimized_resume(resume_data, jd_data, analysis_data)

    async def generate_career_roadmap(
        self,
        resume_data: Dict[str, Any],
        jd_data: Dict[str, Any],
        missing_skills: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        return await self.fallback.generate_career_roadmap(resume_data, jd_data, missing_skills)

    async def generate_interview_questions(
        self,
        resume_data: Dict[str, Any],
        jd_data: Dict[str, Any],
        analysis_data: Dict[str, Any]
    ) -> List[Dict[str, Any]]:
        return await self.fallback.generate_interview_questions(resume_data, jd_data, analysis_data)

    async def career_coach_chat(
        self,
        messages: List[Dict[str, str]],
        context: Dict[str, Any]
    ) -> Dict[str, Any]:
        return await self.fallback.career_coach_chat(messages, context)
