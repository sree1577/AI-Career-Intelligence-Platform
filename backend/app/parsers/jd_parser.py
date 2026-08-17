import re
from typing import Dict, Any, List

COMMON_TECH_KEYWORDS = [
    "Python", "FastAPI", "Django", "Flask", "JavaScript", "TypeScript", "React", "Next.js",
    "Node.js", "Express", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Docker", "Kubernetes",
    "AWS", "GCP", "Azure", "Git", "GitHub", "REST APIs", "GraphQL", "CI/CD", "Linux",
    "Microservices", "System Design", "SQL", "NoSQL", "Java", "Spring Boot", "Kafka",
    "Elasticsearch", "Celery", "RabbitMQ", "OAuth2", "JWT", "Terraform", "Airflow",
    "PyTorch", "TensorFlow", "Scikit-Learn", "Pandas", "NumPy", "C++", "Golang", "Rust"
]

class JobDescriptionParser:
    @staticmethod
    def extract_title(text: str) -> str:
        lines = [line.strip() for line in text.split("\n") if line.strip()]
        if not lines:
            return "Software Engineer"
        first_line = lines[0]
        # Look for common job titles
        title_match = re.search(r'(Senior|Junior|Lead|Principal|Staff)?\s*(Backend|Frontend|Full[- ]?Stack|Software|Data|DevOps|Machine Learning|AI|Cloud|Platform|Systems)?\s*(Engineer|Developer|Architect|Specialist|Manager)', text, re.IGNORECASE)
        if title_match:
            return title_match.group(0).strip().title()
        if len(first_line) < 60:
            return first_line
        return "Software Engineer"

    @staticmethod
    def extract_company(text: str) -> str:
        company_match = re.search(r'(?:at|company:|about)\s+([A-Z][A-Za-z0-9\s&,.-]{2,30})', text, re.IGNORECASE)
        if company_match:
            comp = company_match.group(1).strip()
            if not any(w in comp.lower() for w in ["the", "we", "our", "you", "this", "job"]):
                return comp
        return "Tech Innovations Corp"

    @staticmethod
    def extract_experience_requirement(text: str) -> str:
        exp_match = re.search(r'(\d+\+?\s*(?:to\s*\d+)?\s*(?:years?|yrs?)(?:\s+of)?(?:\s+experience)?)', text, re.IGNORECASE)
        if exp_match:
            return exp_match.group(1).strip()
        return "2+ years of relevant experience"

    @staticmethod
    def extract_education_requirement(text: str) -> str:
        edu_match = re.search(r'(Bachelor(?:[\'’]s)?|Master(?:[\'’]s)?|B\.?S\.?|B\.?Tech|M\.?S\.?|PhD)\s*(?:degree)?\s*(?:in\s+([A-Za-z\s]+))?', text, re.IGNORECASE)
        if edu_match:
            return edu_match.group(0).strip()
        return "Bachelor's degree in Computer Science or related field"

    @classmethod
    def extract_skills_and_keywords(cls, text: str) -> Dict[str, List[str]]:
        text_lower = text.lower()
        found_tech = []
        for kw in COMMON_TECH_KEYWORDS:
            pattern = rf'\b{re.escape(kw.lower())}\b'
            if re.search(pattern, text_lower):
                found_tech.append(kw)

        # Distinguish required vs preferred based on surrounding section headers
        required_skills = []
        preferred_skills = []

        is_preferred_section = False
        lines = text.split("\n")
        for line in lines:
            lower = line.lower()
            if any(p in lower for p in ["nice to have", "preferred", "bonus", "plus", "desirable"]):
                is_preferred_section = True
            elif any(r in lower for r in ["required", "qualifications", "must have", "requirements", "what you need"]):
                is_preferred_section = False

            for skill in found_tech:
                if re.search(rf'\b{re.escape(skill.lower())}\b', lower):
                    if is_preferred_section:
                        if skill not in preferred_skills:
                            preferred_skills.append(skill)
                    else:
                        if skill not in required_skills:
                            required_skills.append(skill)

        # Ensure all found tech are included somewhere
        for t in found_tech:
            if t not in required_skills and t not in preferred_skills:
                required_skills.append(t)

        if not required_skills:
            required_skills = ["Python", "FastAPI", "PostgreSQL", "REST APIs", "Git"]
        if not preferred_skills:
            preferred_skills = ["Docker", "AWS", "Redis", "CI/CD"]

        keywords = list(dict.fromkeys(required_skills + preferred_skills + ["Microservices", "Scalability", "Agile", "Distributed Systems"]))

        return {
            "required_skills": required_skills,
            "preferred_skills": preferred_skills,
            "technologies": found_tech or required_skills,
            "keywords": keywords
        }

    @classmethod
    def extract_responsibilities(cls, text: str) -> List[str]:
        lines = text.split("\n")
        responsibilities = []
        is_resp_section = False
        for line in lines:
            line_str = line.strip()
            if not line_str:
                continue
            lower = line_str.lower()
            if any(r in lower for r in ["responsibilities", "what you'll do", "what you will do", "duties", "role overview"]) and len(lower) < 40:
                is_resp_section = True
                continue
            elif any(h in lower for h in ["qualifications", "requirements", "skills", "benefits", "about us"]) and len(lower) < 40:
                is_resp_section = False
                continue

            if is_resp_section and len(line_str) > 15:
                responsibilities.append(line_str.strip("-*• "))

        if not responsibilities:
            responsibilities = [
                "Design, develop, and maintain high-performance RESTful APIs and backend services.",
                "Collaborate with engineering, product, and design teams to deliver high-quality software features.",
                "Optimize database queries, data schemas, and backend architecture for scale and reliability.",
                "Write clean, maintainable, and well-tested code following best engineering practices.",
                "Participate in code reviews, architectural discussions, and continuous deployment pipelines."
            ]

        return responsibilities[:8]

    @classmethod
    def parse(cls, raw_text: str) -> Dict[str, Any]:
        title = cls.extract_title(raw_text)
        company = cls.extract_company(raw_text)
        exp_req = cls.extract_experience_requirement(raw_text)
        edu_req = cls.extract_education_requirement(raw_text)
        skills_kw = cls.extract_skills_and_keywords(raw_text)
        responsibilities = cls.extract_responsibilities(raw_text)

        return {
            "title": title,
            "company": company,
            "location": "Remote / Hybrid",
            "experience_requirements": exp_req,
            "education_requirements": edu_req,
            "required_skills": skills_kw["required_skills"],
            "preferred_skills": skills_kw["preferred_skills"],
            "responsibilities": responsibilities,
            "technologies": skills_kw["technologies"],
            "domain_knowledge": ["Cloud Architecture", "Scalable Web Systems", "API Design"],
            "keywords": skills_kw["keywords"]
        }
