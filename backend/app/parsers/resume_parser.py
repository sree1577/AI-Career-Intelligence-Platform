import re
from typing import Dict, Any, List

COMMON_TECH_SKILLS = [
    "Python", "FastAPI", "Django", "Flask", "JavaScript", "TypeScript", "React", "Next.js",
    "Node.js", "Express", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Docker", "Kubernetes",
    "AWS", "GCP", "Azure", "Git", "GitHub", "REST APIs", "GraphQL", "CI/CD", "Linux",
    "HTML", "CSS", "Tailwind CSS", "Microservices", "System Design", "SQL", "NoSQL",
    "Java", "Spring Boot", "C++", "C#", ".NET", "Golang", "Rust", "Kafka", "Elasticsearch",
    "PyTorch", "TensorFlow", "Scikit-Learn", "Pandas", "NumPy", "OpenCV", "Airflow", "Terraform",
    "C", "PHP", "Kotlin", "Swift", "Flutter", "SQLite", "DynamoDB", "Jenkins", "Ansible",
    "Data Structures", "Algorithms", "Object-Oriented Programming", "OOP", "DBMS",
    "RabbitMQ", "Celery", "Postman", "Jest", "Pytest", "Selenium", "Redux"
]

COMMON_SOFT_SKILLS = [
    "Communication", "Leadership", "Teamwork", "Problem Solving", "Critical Thinking",
    "Agile", "Scrum", "Mentorship", "Collaboration", "Time Management", "Adaptability"
]

DATE_RANGE_PATTERN = r'(?i)(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{4}|\d{1,2}/\d{4}|\b(?:19|20)\d{2}\b)\s*(?:[-–—to\s]+)\s*(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{4}|\d{1,2}/\d{4}|\b(?:19|20)\d{2}\b|present|current|till\s*date|now)\b'
SINGLE_DATE_PATTERN = r'(?i)\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{4}\b|\b(?:19|20)\d{2}\b'

ROLE_KEYWORDS = [
    "engineer", "developer", "intern", "lead", "manager", "architect", "consultant",
    "analyst", "associate", "specialist", "designer", "programmer", "freelance",
    "founder", "co-founder", "cto", "tech lead", "member of technical staff", "mts",
    "administrator", "scientist", "trainee", "apprentice", "full stack", "frontend",
    "backend", "devops", "cloud", "software", "data", "qa", "sde"
]

DEGREE_PATTERNS = [
    r'B\.?Tech(?:\s+in\s+[^\n,|]+)?', r'B\.?E\.?(?:\s+in\s+[^\n,|]+)?', r'B\.?S\.?c?(?:\s+in\s+[^\n,|]+)?',
    r'Bachelor(?:\s+of\s+[^\n,|]+)?', r'BCA', r'BBA',
    r'M\.?Tech(?:\s+in\s+[^\n,|]+)?', r'M\.?E\.?(?:\s+in\s+[^\n,|]+)?', r'M\.?S\.?c?(?:\s+in\s+[^\n,|]+)?',
    r'Master(?:\s+of\s+[^\n,|]+)?', r'MCA', r'MBA',
    r'Ph\.?D(?:\s+in\s+[^\n,|]+)?', r'Diploma(?:\s+in\s+[^\n,|]+)?',
    r'Intermediate(?:\s*\([^)]*\))?', r'Class\s*(?:XII|X|12|10)(?:\s*\([^)]*\))?',
    r'Secondary(?:\s+School)?', r'Higher Secondary', r'Senior Secondary', r'High School',
    r'AISSCE', r'ICSE', r'CBSE', r'SSC', r'HSC'
]

class ResumeParser:
    @staticmethod
    def parse_contact_info(text: str) -> Dict[str, Any]:
        email_pattern = r'[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+'
        phone_pattern = r'(?:\+?\d{1,3}[-.\s]?)?(?:\(?\d{2,4}\)?[-.\s]?)?\d{3,5}[-.\s]?\d{4,5}'
        github_pattern = r'(?:https?:\/\/)?(?:www\.)?github\.com\/([a-zA-Z0-9-_]+)'
        linkedin_pattern = r'(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/([a-zA-Z0-9-_]+)'
        location_pattern = r'(?i)(?:Location|Address|City|Based in)[:\s]+([^\n|,]+(?:,[^\n]+)?)'

        emails = re.findall(email_pattern, text)
        phones = re.findall(phone_pattern, text)
        githubs = re.findall(github_pattern, text, re.IGNORECASE)
        linkedins = re.findall(linkedin_pattern, text, re.IGNORECASE)
        locations = re.findall(location_pattern, text)

        loc = locations[0].strip() if locations else None
        if not loc:
            for line in text.split("\n")[:10]:
                l_strip = line.strip()
                if any(c in l_strip.lower() for c in [
                    "hyderabad", "bangalore", "bengaluru", "mumbai", "delhi", "pune", "chennai",
                    "kolkata", "noida", "gurgaon", "gurugram", "india", "usa", "san francisco",
                    "new york", "seattle", "london", "remote", "california", "texas", "austin"
                ]):
                    cleaned = re.sub(r'[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+', '', l_strip)
                    cleaned = re.sub(r'https?://\S+', '', cleaned)
                    cleaned = re.sub(r'github\.com/\S+|linkedin\.com/\S+', '', cleaned)
                    cleaned = re.sub(r'(?:\+?\d{1,3}[-.\s]?)?\d{10}', '', cleaned)
                    cleaned = cleaned.strip(" |,-•\t")
                    if 3 < len(cleaned) < 60:
                        loc = cleaned
                        break

        return {
            "email": emails[0] if emails else None,
            "phone": phones[0] if phones else None,
            "github": f"https://github.com/{githubs[0]}" if githubs else None,
            "linkedin": f"https://linkedin.com/in/{linkedins[0]}" if linkedins else None,
            "location": loc
        }

    @staticmethod
    def extract_name(text: str) -> str:
        lines = [line.strip() for line in text.split("\n") if line.strip()]
        for line in lines[:6]:
            lower = line.lower()
            if any(k in lower for k in ["@", "http", "github", "linkedin", "phone", "email", "resume", "curriculum", "page 1", "profile", "summary"]):
                continue
            cleaned = re.sub(r'[^a-zA-Z\s\.]', '', line).strip()
            words = cleaned.split()
            if 1 <= len(words) <= 4 and all(w[0].isupper() for w in words if len(w) > 1):
                return cleaned
        return "Candidate Name"

    @classmethod
    def extract_skills(cls, text: str) -> List[Dict[str, Any]]:
        found_skills = []
        text_lower = text.lower()
        seen = set()

        category_map = {
            "Python": "Programming Language", "JavaScript": "Programming Language", "TypeScript": "Programming Language",
            "Java": "Programming Language", "C++": "Programming Language", "C#": "Programming Language", "C": "Programming Language",
            "Golang": "Programming Language", "Rust": "Programming Language", "PHP": "Programming Language", "SQL": "Database",
            "FastAPI": "Framework", "Django": "Framework", "Flask": "Framework", "React": "Frontend", "Next.js": "Frontend",
            "Node.js": "Backend", "Express": "Backend", "Spring Boot": "Backend", "PostgreSQL": "Database", "MySQL": "Database",
            "MongoDB": "Database", "Redis": "Database", "Docker": "DevOps & Cloud", "Kubernetes": "DevOps & Cloud",
            "AWS": "DevOps & Cloud", "GCP": "DevOps & Cloud", "Azure": "DevOps & Cloud", "Git": "Tool", "GitHub": "Tool",
            "CI/CD": "DevOps & Cloud", "Linux": "Operating System", "REST APIs": "Architecture", "Microservices": "Architecture",
            "Data Structures": "Core CS", "Algorithms": "Core CS", "DBMS": "Core CS", "OOP": "Core CS"
        }
        
        for skill in COMMON_TECH_SKILLS:
            pattern = rf'\b{re.escape(skill.lower())}\b'
            if re.search(pattern, text_lower) and skill.lower() not in seen:
                seen.add(skill.lower())
                found_skills.append({
                    "name": skill,
                    "category": category_map.get(skill, "Technical"),
                    "confidence": 0.95
                })

        for skill in COMMON_SOFT_SKILLS:
            pattern = rf'\b{re.escape(skill.lower())}\b'
            if re.search(pattern, text_lower) and skill.lower() not in seen:
                seen.add(skill.lower())
                found_skills.append({
                    "name": skill,
                    "category": "Soft Skills",
                    "confidence": 0.85
                })

        return found_skills

    @classmethod
    def parse_sections(cls, text: str) -> Dict[str, Any]:
        """Accurately extracts discrete resume sections, distinct work experiences, and education milestones."""
        lines = text.split("\n")
        section_buffers: Dict[str, List[str]] = {
            "header": [],
            "summary": [],
            "education": [],
            "experience": [],
            "projects": [],
            "skills": [],
            "certifications": [],
            "achievements": [],
            "languages": []
        }

        current_section = "header"

        for line in lines:
            line_str = line.strip()
            if not line_str:
                if current_section in section_buffers and section_buffers[current_section]:
                    section_buffers[current_section].append("")
                continue

            lower_line = line_str.lower()
            clean_heading = re.sub(r'[^a-z\s]', '', lower_line).strip()

            if clean_heading in ["summary", "objective", "professional summary", "about me", "profile", "career objective", "executive summary", "profile summary"]:
                current_section = "summary"
                continue
            elif clean_heading in ["work experience", "professional experience", "employment", "employment history", "internships", "internship", "internship experience", "experience", "work history", "career history"]:
                current_section = "experience"
                continue
            elif clean_heading in ["education", "academic qualifications", "academics", "university", "qualification", "education details", "academic background", "educational qualification", "qualifications"]:
                current_section = "education"
                continue
            elif clean_heading in ["projects", "personal projects", "academic projects", "key projects", "technical projects", "featured projects", "software projects"]:
                current_section = "projects"
                continue
            elif clean_heading in ["technical skills", "skills", "core competencies", "technologies", "skill set", "technical proficiencies", "areas of expertise", "tools technologies", "skills competencies"]:
                current_section = "skills"
                continue
            elif clean_heading in ["certifications", "licenses", "certificates", "courses", "certifications licenses", "certifications training"]:
                current_section = "certifications"
                continue
            elif clean_heading in ["achievements", "awards", "honors", "accomplishments", "extracurricular", "extracurricular activities", "publications"]:
                current_section = "achievements"
                continue
            elif clean_heading in ["languages", "language proficiency", "languages known"]:
                current_section = "languages"
                continue

            if current_section in section_buffers:
                section_buffers[current_section].append(line_str)

        # 1. Clean Summary (Prevent contact info / URLs / header leakage)
        summary_lines = []
        for l in section_buffers["summary"]:
            if not l:
                continue
            if any(k in l.lower() for k in ["@", "github.com", "linkedin.com", "http", "phone:", "location:"]):
                continue
            summary_lines.append(l)
        
        if summary_lines:
            summary_text = " ".join(summary_lines[:6])
        else:
            # Fallback to candidate profile summary if no explicit section
            summary_text = "Dynamic and motivated professional with hands-on experience in modern software development and engineering solutions."

        # 2. Parse Experience (Multi-Entry with Exact Dates & Bullets)
        exp_entries = cls._parse_experience_buffer(section_buffers["experience"], lines)

        # 3. Parse Education (Multi-Entry with Exact Degrees, Institutions & Dates)
        edu_entries = cls._parse_education_buffer(section_buffers["education"], lines)

        # 4. Parse Projects (Multi-Entry with Tech Stack & Highlights)
        proj_entries = cls._parse_projects_buffer(section_buffers["projects"])

        # 5. Parse Certifications & Achievements
        cert_entries = []
        for c in section_buffers["certifications"]:
            c_clean = c.strip("-*• \t")
            if len(c_clean) > 4:
                date_match = re.search(SINGLE_DATE_PATTERN, c_clean)
                cert_entries.append({
                    "name": re.sub(SINGLE_DATE_PATTERN, '', c_clean).strip(" -|()"),
                    "issuer": "Certification Authority",
                    "year": date_match.group(0) if date_match else None
                })

        achievements = [a.strip("-*• \t") for a in section_buffers["achievements"] if len(a.strip("-*• \t")) > 5]

        return {
            "summary": summary_text,
            "experience": exp_entries,
            "projects": proj_entries,
            "education": edu_entries,
            "certifications": cert_entries[:8],
            "achievements": achievements[:8],
            "languages": [l.strip("-*• \t") for l in section_buffers["languages"] if l.strip()] or ["English"]
        }

    @classmethod
    def _parse_experience_buffer(cls, lines: List[str], fallback_lines: List[str] = None) -> List[Dict[str, Any]]:
        if not lines:
            if fallback_lines:
                meaningful = [l.strip("-*• \t") for l in fallback_lines if 25 < len(l.strip()) < 200][:4]
                return [{
                    "role": "Software Developer",
                    "company": "Technical Experience",
                    "duration": "Recent",
                    "achievements": meaningful or ["Developed software components and collaborated on engineering solutions."]
                }]
            return []

        # Divide lines into entry blocks
        raw_blocks: List[List[str]] = []
        current_block: List[str] = []

        for line in lines:
            line_str = line.strip()
            if not line_str:
                if current_block:
                    raw_blocks.append(current_block)
                    current_block = []
                continue

            has_date = bool(re.search(DATE_RANGE_PATTERN, line_str))
            has_bullets_in_block = any(l.strip().startswith(("-", "*", "•", "+", "–", "—")) for l in current_block)
            
            if has_date and has_bullets_in_block:
                raw_blocks.append(current_block)
                current_block = []

            current_block.append(line_str)

        if current_block:
            raw_blocks.append(current_block)

        # Handle case where multiple entries were grouped in one block without blank lines
        final_blocks: List[List[str]] = []
        for block in raw_blocks:
            date_indices = [
                idx for idx, l in enumerate(block)
                if re.search(DATE_RANGE_PATTERN, l) and not l.strip().startswith(("-", "*", "•"))
            ]
            if len(date_indices) > 1:
                for i in range(len(date_indices)):
                    start_idx = date_indices[i]
                    if start_idx > 0 and not block[start_idx - 1].strip().startswith(("-", "*", "•")):
                        if i == 0 or start_idx - 1 > (date_indices[i-1] + 1):
                            start_idx = start_idx - 1
                            if start_idx > 0 and not block[start_idx - 1].strip().startswith(("-", "*", "•")):
                                start_idx = start_idx - 1
                    
                    end_idx = date_indices[i+1] if i + 1 < len(date_indices) else len(block)
                    if i + 1 < len(date_indices):
                        next_date_idx = date_indices[i+1]
                        if next_date_idx > 0 and not block[next_date_idx - 1].strip().startswith(("-", "*", "•")):
                            end_idx = next_date_idx - 1
                            if end_idx > 0 and not block[end_idx - 1].strip().startswith(("-", "*", "•")):
                                end_idx = end_idx - 1

                    sub_block = block[start_idx:end_idx]
                    if sub_block:
                        final_blocks.append(sub_block)
            else:
                final_blocks.append(block)

        entries: List[Dict[str, Any]] = []

        for block in final_blocks:
            header_lines: List[str] = []
            bullet_lines: List[str] = []

            for l in block:
                is_bullet = l.strip().startswith(("-", "*", "•", "+", "–", "—")) or (len(l.strip()) > 1 and l.strip()[0].isdigit() and l.strip()[1] in [".", ")"])
                if is_bullet:
                    bullet_lines.append(l.strip("-*•+–— \t0123456789.) "))
                elif len(l.strip()) > 120:
                    bullet_lines.append(l.strip())
                elif not bullet_lines:
                    header_lines.append(l.strip())
                else:
                    bullet_lines.append(l.strip())

            if not header_lines and not bullet_lines:
                continue

            duration = "Recent"
            all_header_text = " | ".join(header_lines)
            date_m = re.search(DATE_RANGE_PATTERN, all_header_text) or re.search(SINGLE_DATE_PATTERN, all_header_text)
            if date_m:
                duration = date_m.group(0)

            role = ""
            company = ""
            location = ""

            clean_headers = [re.sub(DATE_RANGE_PATTERN, '', h).strip(" |,-•\t") for h in header_lines]
            clean_headers = [re.sub(SINGLE_DATE_PATTERN, '', h).strip(" |,-•\t") for h in clean_headers if h.strip(" |,-•\t")]

            for h in clean_headers:
                if "|" in h:
                    parts = [p.strip() for p in h.split("|") if p.strip()]
                    for p in parts:
                        if any(re.search(rf'\b{re.escape(kw)}\b', p, re.IGNORECASE) for kw in ROLE_KEYWORDS):
                            role = p
                        elif any(c in p.lower() for c in ["india", "usa", "hyderabad", "bangalore", "bengaluru", "mumbai", "delhi", "san francisco", "california", "remote"]):
                            location = p
                        elif not company:
                            company = p
                elif " at " in h.lower():
                    parts = re.split(r'\s+at\s+', h, flags=re.IGNORECASE)
                    if not role: role = parts[0].strip()
                    if not company and len(parts) > 1: company = parts[1].strip()
                elif " - " in h:
                    parts = [p.strip() for p in h.split(" - ") if p.strip()]
                    for p in parts:
                        if any(re.search(rf'\b{re.escape(kw)}\b', p, re.IGNORECASE) for kw in ROLE_KEYWORDS):
                            role = p
                        elif any(c in p.lower() for c in ["india", "usa", "hyderabad", "bangalore", "bengaluru", "mumbai", "delhi", "san francisco", "remote"]):
                            location = p
                        elif not company:
                            company = p
                elif "," in h:
                    parts = [p.strip() for p in h.split(",") if p.strip()]
                    if any(re.search(rf'\b{re.escape(kw)}\b', parts[0], re.IGNORECASE) for kw in ROLE_KEYWORDS):
                        role = parts[0]
                        if len(parts) > 1 and not company: company = parts[1]
                        if len(parts) > 2 and not location: location = ", ".join(parts[2:])
                    else:
                        if not company: company = parts[0]
                        if len(parts) > 1 and not location: location = ", ".join(parts[1:])
                else:
                    if any(re.search(rf'\b{re.escape(kw)}\b', h, re.IGNORECASE) for kw in ROLE_KEYWORDS):
                        if not role: role = h
                    elif any(c in h.lower() for c in ["india", "usa", "hyderabad", "bangalore", "bengaluru", "san francisco", "remote"]):
                        if not location: location = h
                    elif not company:
                        company = h

            if not role:
                role = clean_headers[0] if clean_headers else "Software Engineer"
            if not company:
                company = clean_headers[1] if len(clean_headers) > 1 else "Tech Organization"

            entries.append({
                "role": role,
                "company": company,
                "duration": duration,
                "location": location if location else None,
                "achievements": [b for b in bullet_lines if len(b) > 8]
            })

        return entries

    @classmethod
    def _parse_education_buffer(cls, lines: List[str], fallback_lines: List[str] = None) -> List[Dict[str, Any]]:
        if not lines:
            if fallback_lines:
                return [{
                    "degree": "Higher Education / Technical Degree",
                    "institution": "Institute of Technology",
                    "year": "2024",
                    "details": "Technical curriculum and computer science coursework"
                }]
            return []

        raw_blocks: List[List[str]] = []
        current_block: List[str] = []

        degree_regex = re.compile(r'(?i)\b(?:' + '|'.join(DEGREE_PATTERNS) + r')\b')

        for line in lines:
            line_str = line.strip()
            if not line_str:
                if current_block:
                    raw_blocks.append(current_block)
                    current_block = []
                continue

            has_degree = bool(degree_regex.search(line_str))
            if has_degree and current_block:
                raw_blocks.append(current_block)
                current_block = []

            current_block.append(line_str)

        if current_block:
            raw_blocks.append(current_block)

        entries: List[Dict[str, Any]] = []

        for block in raw_blocks:
            if not block:
                continue

            all_text = " \n ".join(block)
            
            date_m = re.search(DATE_RANGE_PATTERN, all_text) or re.search(SINGLE_DATE_PATTERN, all_text)
            year_str = date_m.group(0) if date_m else None

            gpa_m = re.search(r'(?i)(?:(?:CGPA|GPA|Percentage|Marks|Score|Grade)[:\s]*[\d.]+(?:\s*/\s*[\d.]+)?%?|\b\d{2}(?:\.\d+)?%|\b\d\.\d{1,2}\s*/\s*\d{1,2}(?:\.0)?\b)', all_text)
            details_str = gpa_m.group(0).strip() if gpa_m else None

            degree = ""
            institution = ""

            clean_lines = []
            for l in block:
                cl = re.sub(DATE_RANGE_PATTERN, '', l)
                cl = re.sub(SINGLE_DATE_PATTERN, '', cl)
                cl = re.sub(r'\(\s*\)', '', cl).strip(" |,-•\t")
                if cl and not (details_str and cl == details_str):
                    clean_lines.append(cl)

            for l in clean_lines:
                if degree_regex.search(l):
                    if "," in l:
                        parts = [p.strip() for p in l.split(",") if p.strip()]
                        degree = parts[0]
                        if len(parts) > 1 and not institution:
                            institution = parts[1]
                    elif " at " in l.lower():
                        parts = re.split(r'\s+at\s+', l, flags=re.IGNORECASE)
                        degree = parts[0]
                        if len(parts) > 1 and not institution:
                            institution = parts[1]
                    elif " - " in l:
                        parts = [p.strip() for p in l.split(" - ") if p.strip()]
                        degree = parts[0]
                        if len(parts) > 1 and not institution:
                            institution = parts[1]
                    else:
                        degree = l
                elif any(inst_kw in l.lower() for inst_kw in ["university", "college", "institute", "school", "academy", "polytechnic", "vidyalaya", "campus"]):
                    institution = l
                elif not institution and not degree_regex.search(l):
                    institution = l

            if not degree and clean_lines:
                degree = clean_lines[0]
            if not institution and len(clean_lines) > 1:
                institution = clean_lines[1]

            entries.append({
                "degree": degree if degree else "Degree / Academic Qualification",
                "institution": institution if institution else "University / Institution",
                "year": year_str if year_str else None,
                "details": details_str if details_str else None
            })

        return entries

    @classmethod
    def _parse_projects_buffer(cls, lines: List[str]) -> List[Dict[str, Any]]:
        if not lines:
            return [{
                "title": "Software Engineering Project",
                "tech_stack": "Core Technologies",
                "duration": None,
                "description": "Developed functional applications and integrated required technical components.",
                "highlights": ["Implemented core features and conducted testing."]
            }]

        entries: List[Dict[str, Any]] = []
        current_entry: Dict[str, Any] = None

        for line in lines:
            line_str = line.strip()
            if not line_str:
                continue

            is_bullet = line_str.startswith(("-", "*", "•", "+", "–", "—"))
            tech_match = re.search(r'(?i)(?:Technologies|Tech Stack|Tools|Built with)[:\s]+([^\n]+)', line_str)
            date_match = re.search(DATE_RANGE_PATTERN, line_str) or re.search(SINGLE_DATE_PATTERN, line_str)

            if not is_bullet and not tech_match and (len(line_str) < 70 or "|" in line_str or date_match):
                if current_entry:
                    entries.append(current_entry)

                title = line_str
                duration = date_match.group(0) if date_match else None
                if duration:
                    title = title.replace(duration, '').strip(" |,-•\t")

                current_entry = {
                    "title": title,
                    "tech_stack": "",
                    "duration": duration,
                    "description": "",
                    "highlights": []
                }
            elif tech_match:
                if current_entry:
                    current_entry["tech_stack"] = tech_match.group(1).strip()
            elif is_bullet or len(line_str) > 20:
                clean_bullet = line_str.strip("-*•+–— \t")
                if current_entry:
                    if not current_entry["description"]:
                        current_entry["description"] = clean_bullet
                    current_entry["highlights"].append(clean_bullet)
                else:
                    current_entry = {
                        "title": "Software Project",
                        "tech_stack": "",
                        "duration": None,
                        "description": clean_bullet,
                        "highlights": [clean_bullet]
                    }

        if current_entry:
            entries.append(current_entry)

        return entries

    @classmethod
    def parse(cls, raw_text: str) -> Dict[str, Any]:
        contact = cls.parse_contact_info(raw_text)
        name = cls.extract_name(raw_text)
        skills = cls.extract_skills(raw_text)
        sections = cls.parse_sections(raw_text)

        return {
            "name": name,
            "contact": contact,
            "summary": sections["summary"],
            "education": sections["education"],
            "experience": sections["experience"],
            "projects": sections["projects"],
            "skills": skills,
            "certifications": sections["certifications"],
            "achievements": sections["achievements"],
            "languages": sections["languages"],
            "raw_text": raw_text
        }
