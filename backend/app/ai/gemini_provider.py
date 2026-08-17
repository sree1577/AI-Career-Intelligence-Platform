import json
from typing import Dict, Any, List, Optional
from backend.app.ai.provider import AIProvider
from backend.app.ai.demo_provider import DemoProvider
from backend.app.core.config import settings

class GeminiProvider(AIProvider):
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or settings.AI_API_KEY
        self.fallback = DemoProvider()
        self.client = None
        if self.api_key:
            try:
                from google import genai
                self.client = genai.Client(api_key=self.api_key)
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
You are an expert AI Career Intelligence & ATS Scoring Engine.
Compare this candidate's Resume against the Job Description (JD) and produce an explainable, multi-dimensional assessment.

SAFETY RULES:
- Never fabricate skills or experience.
- Missing skills must be marked as "Not found or not sufficiently evidenced in the provided resume".

Candidate Profile: {json.dumps(user_profile or {})}
Structured Resume: {json.dumps(resume_data)}
Structured Job Description: {json.dumps(jd_data)}

Return ONLY valid JSON matching this exact structure:
{{
  "overall_match_score": 82.0,
  "ats_score": 84.0,
  "technical_skill_score": 88.0,
  "experience_score": 76.0,
  "education_score": 95.0,
  "projects_score": 85.0,
  "keywords_score": 79.0,
  "responsibilities_score": 81.0,
  "interview_readiness_score": 72.0,
  "score_explanations": {{
    "overall": "detailed explanation...",
    "technical_skills": "detailed explanation...",
    "experience": "detailed explanation...",
    "education": "detailed explanation...",
    "projects": "detailed explanation...",
    "keywords": "detailed explanation...",
    "responsibilities": "detailed explanation..."
  }},
  "resume_strengths": ["...", "..."],
  "resume_weaknesses": ["...", "..."],
  "quality_metrics": {{"action_verbs_score": 85, "quantifiable_metrics_score": 75, "formatting_score": 90, "relevance_depth_score": 82}},
  "strong_matches": [{{"skill": "Python", "resume_evidence": "...", "importance": "High"}}],
  "partial_matches": [{{"skill": "Docker", "resume_evidence": "...", "missing_depth": "...", "recommendation": "..."}}],
  "missing_skills": [{{"skill": "AWS", "is_required": true, "priority": "High", "recommendation": "..."}}],
  "keyword_matches": [{{"keyword": "FastAPI", "in_resume": true, "frequency": 3, "importance": "High"}}],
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
            response = self.client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt,
                config={"response_mime_type": "application/json"}
            )
            data = json.loads(response.text)
            data["provider_used"] = "gemini"
            data["is_demo"] = 0
            return data
        except Exception:
            res = await self.fallback.analyze_resume_and_jd(resume_data, jd_data, user_profile)
            res["provider_used"] = "gemini_fallback"
            return res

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
Optimize this candidate's resume specifically for the target job: {jd_data.get('title')}.
SAFETY RULE: Strictly 0% fabrication. Do NOT add missing JD skills to the resume or invent new jobs/metrics. Only rewrite, reorganize, clarify, and elevate existing candidate achievements using strong action verbs and the XYZ formula.
Resume: {json.dumps(resume_data)}
JD: {json.dumps(jd_data)}

Return JSON list:
[
  {{
    "section_name": "Professional Summary",
    "original_content": "...",
    "optimized_content": "...",
    "changes_made": ["..."],
    "safety_notes": "Guaranteed 0% fabrication. Genuine profile restyled."
  }}
]
"""
            response = self.client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt,
                config={"response_mime_type": "application/json"}
            )
            return json.loads(response.text)
        except Exception:
            return await self.fallback.generate_optimized_resume(resume_data, jd_data, analysis_data)

    async def generate_career_roadmap(
        self,
        resume_data: Dict[str, Any],
        jd_data: Dict[str, Any],
        missing_skills: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        if not self.client:
            return await self.fallback.generate_career_roadmap(resume_data, jd_data, missing_skills)
        try:
            prompt = f"""
Generate an actionable 6-week career roadmap to bridge the candidate's skill gaps for {jd_data.get('title')}.
Missing Skills: {json.dumps(missing_skills)}
Return JSON:
{{
  "title": "6-Week Career Roadmap for {jd_data.get('title')}",
  "target_role": "{jd_data.get('title')}",
  "total_weeks": 6,
  "summary": "...",
  "items": [
    {{
      "week_number": 1,
      "skill_or_topic": "...",
      "priority": "High",
      "reason": "...",
      "prerequisites": ["..."],
      "learning_resources": ["..."],
      "actionable_project": "..."
    }}
  ]
}}
"""
            response = self.client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt,
                config={"response_mime_type": "application/json"}
            )
            return json.loads(response.text)
        except Exception:
            return await self.fallback.generate_career_roadmap(resume_data, jd_data, missing_skills)

    async def generate_interview_questions(
        self,
        resume_data: Dict[str, Any],
        jd_data: Dict[str, Any],
        analysis_data: Dict[str, Any]
    ) -> List[Dict[str, Any]]:
        if not self.client:
            return await self.fallback.generate_interview_questions(resume_data, jd_data, analysis_data)
        try:
            prompt = f"""
Generate 6 targeted interview questions across categories (Resume-based, Technical, System Design, Behavioral, Skill Gap) for {jd_data.get('title')}.
Resume: {json.dumps(resume_data)}
JD: {json.dumps(jd_data)}
Return JSON list:
[
  {{
    "category": "Technical",
    "difficulty": "Intermediate",
    "question": "...",
    "context_source": "...",
    "what_interviewer_looks_for": "...",
    "suggested_answer_framework": "...",
    "sample_answer": "..."
  }}
]
"""
            response = self.client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt,
                config={"response_mime_type": "application/json"}
            )
            return json.loads(response.text)
        except Exception:
            return await self.fallback.generate_interview_questions(resume_data, jd_data, analysis_data)

    async def career_coach_chat(
        self,
        messages: List[Dict[str, str]],
        context: Dict[str, Any]
    ) -> Dict[str, Any]:
        if not self.client:
            return await self.fallback.career_coach_chat(messages, context)
        try:
            prompt = f"""
You are an expert AI Career Coach.
Context:
{json.dumps(context)}

Conversation History:
{json.dumps(messages)}

Provide a helpful, grounded response referencing the candidate's actual resume and target job.
Return JSON:
{{
  "content": "markdown response...",
  "citations": [{{"source": "Resume Analysis", "detail": "..."}}],
  "suggested_followups": ["...", "..."]
}}
"""
            response = self.client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt,
                config={"response_mime_type": "application/json"}
            )
            return json.loads(response.text)
        except Exception:
            return await self.fallback.career_coach_chat(messages, context)
