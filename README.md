# AI Career Intelligence Platform

> **Full-Stack AI-Powered Resume & Job Description Intelligence System**
>
> Core Paradigm: **Resume + Job Description → AI Analysis → Job Match → Skill Gap → Resume Optimization → Interview Preparation → AI Career Coach**

---

## 1. Overview

The **AI Career Intelligence Platform** is a production-grade career intelligence system designed to analyze a candidate's specific **Resume against a specific Job Description (JD)**. Unlike generic resume parsers or conversational chatbot wrappers, this platform operates as an explainable, multi-dimensional decision engine with zero fabricated experience.

---

## 2. The 18 Core Intelligences

1. **Resume Analysis**: Content completeness, section structure, action verb strength, and quantified achievements.
2. **Job Description Analysis**: Mandatory vs. preferred qualifications, responsibilities, and extracted ATS keywords.
3. **Job Match Score**: Multi-dimensional weighted match fit (Technical 30%, Experience 20%, Responsibilities 20%, Projects 10%, Keywords 10%, Education 10%).
4. **ATS Compatibility Estimate**: Estimated parsing and keyword alignment score with explainable factors.
5. **Technical Skill Match**: Direct overlap and proficiency scoring against JD requirements.
6. **Experience Match**: Assessment of role tenure, engineering ownership, and domain relevance.
7. **Education Match**: Validation of academic degrees and certifications against JD criteria.
8. **Keyword Match**: Density, frequency, and coverage analysis of target industry keywords.
9. **Missing Skills**: Prioritized breakdown of required technologies unevidenced in the resume, with learning guidance.
10. **Partial Skills**: Related or foundational experience identified with recommendations to deepen practical depth.
11. **Strong Matches**: Direct verified qualifications cited with resume evidence.
12. **Responsibility Alignment**: Duty-by-duty matrix showing Requirement, Resume Evidence, Alignment Status, and Explanation.
13. **Resume Weaknesses**: Actionable identification of passive phrasing and missing metrics.
14. **Resume Recommendations**: High-impact improvements with *Current Issue*, *Why It Matters*, and *Recommended Change*.
15. **Job-Specific Resume Optimization**: Restyled bullet points with XYZ formulas and 0% hallucination guarantees.
16. **Personalized Career Roadmap**: Structured 6-week milestone curriculum with status toggles (Not Started, In Progress, Completed).
17. **Interview Preparation Bank**: Targeted technical, behavioral, and architecture questions with revealable answer frameworks.
18. **Context-Aware AI Career Coach**: Conversational advisor grounded in profile, resume, JD, scores, and gaps.

---

## 3. Technology Stack

### Backend
- **Python 3.12+ / 3.14**
- **FastAPI**: Clean layered REST architecture
- **SQLAlchemy 2.0**: Dialect-agnostic ORM supporting both SQLite (instant dev) and PostgreSQL (production)
- **Pydantic V2**: Strict schema validation and response serialization
- **PyPDF & Python-Docx**: Document extraction engines
- **Python-Jose & Passlib / Bcrypt**: Secure JWT token authentication and password hashing
- **Multi-Provider AI Architecture**: Built-in deterministic Demo Engine, Google Gemini (`gemini-2.5-flash`), and OpenAI integrations

### Frontend
- **Next.js 15+ (App Router)** & **React 19**
- **TypeScript 5+**
- **Tailwind CSS**: Sleek dark slate SaaS design system with glassmorphic cards
- **Lucide Icons**: Modern SVG icon set
- **Recharts**: Metric charts and data visualization
- **React Markdown**: Formatted AI Career Coach responses

---

## 4. System Architecture

```
+-----------------------------------------------------------------------------------+
|                           Next.js 15+ Frontend (TypeScript)                       |
|  - Modern SaaS Slate Design System (Tailwind CSS, Lucide React, Recharts)         |
|  - Routes: /, /login, /register, /dashboard, /resume, /jobs, /analysis/[id],      |
|            /skill-gap, /resume/improve, /career-roadmap, /interview, /profile    |
+----------------------------------------+------------------------------------------+
                                         | REST / JSON (JWT Auth)
                                         v
+-----------------------------------------------------------------------------------+
|                                FastAPI Backend                                    |
|  - Clean Layered Architecture (Routes -> Services -> Repositories -> Models)      |
|  - Storage Abstraction (LocalStorageProvider)                                     |
|  - Document Parsers (pypdf, python-docx, heuristic normalizers)                   |
|  - Hybrid Matching & Scoring Engine (Rules + Taxonomy + AI Reasoning)             |
|  - Multi-Provider AI Engine (DemoProvider, GeminiProvider, OpenAIProvider)        |
+----------------------------------------+------------------------------------------+
                                         | SQLAlchemy ORM
                                         v
+-----------------------------------------------------------------------------------+
|                        Database (SQLite / PostgreSQL)                             |
|  - 17 Models: User, Profile, Resume, JobDescription, Analysis, Skill, ResumeSkill,|
|    JobSkill, SkillGap, ResumeRecommendation, ResumeOptimization, CareerRoadmap,   |
|    RoadmapItem, InterviewSession, InterviewQuestion, ChatSession, ChatMessage     |
+-----------------------------------------------------------------------------------+
```

---

## 5. Project Directory Structure

```text
├── backend/
│   ├── app/
│   │   ├── api/routes/         # Auth, Profile, Resumes, Jobs, Analysis, Roadmap, Interview, Chat, Dashboard
│   │   ├── core/               # Config, Database, Security, Exceptions
│   │   ├── models/             # 17 SQLAlchemy Models
│   │   ├── schemas/            # Pydantic V2 Schemas
│   │   ├── services/           # Business Logic Layer
│   │   ├── ai/                 # AIProvider, DemoProvider, GeminiProvider, Factory
│   │   ├── storage/            # LocalStorageProvider abstraction
│   │   ├── parsers/            # DocumentParser (PDF/DOCX), ResumeParser, JDParser
│   │   └── main.py             # FastAPI App Entrypoint
│   ├── tests/                  # Automated Pytest Test Suite
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── app/                # App Router Pages (18 routes)
│   │   ├── components/         # Layout, Charts, Analysis, UI
│   │   ├── context/            # AuthContext & Session State
│   │   └── lib/                # Typed API Client
│   ├── package.json
│   ├── tailwind.config.ts
│   └── Dockerfile
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## 6. Local Setup & Quickstart

### Prerequisites
- Python 3.12+ or 3.14
- Node.js 20+ / 24+ and npm

### 1. Backend Setup
```bash
# Navigate to backend and install dependencies
pip install -r backend/requirements.txt

# Start backend development server (defaults to local SQLite and Demo Mode)
python -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 --reload
```
API Documentation will be available at: `http://localhost:8000/docs`

### 2. Frontend Setup
```bash
# Navigate to frontend and install dependencies
cd frontend
npm install --legacy-peer-deps

# Start Next.js development server
npm run dev
```
Open `http://localhost:3000` in your browser.

---

## 7. Zero-Cost Demo Mode

The platform boots in **Demo Mode** by default (`DEMO_MODE=true`):
- Click **"Live Demo Mode"** on the landing page or login screen to authenticate instantly.
- On the Dashboard, click **"Load Sample Resume + JD Analysis"** to instantly test the full end-to-end intelligence suite with zero API keys or external credits required.

To connect live Google Gemini or OpenAI models, update `.env` or navigate to `/settings`:
```env
AI_PROVIDER=gemini
AI_API_KEY=your_gemini_api_key_here
DEMO_MODE=false
```

---

## 8. Running Automated Tests

Run the full backend test suite:
```bash
python -m pytest backend/tests -v
```

Test coverage includes:
- Authentication & JWT Token issuance
- PDF / DOCX & Text document parsing
- Hybrid matching, explainable scoring & weight verification
- Skill gap classification & recommendation logic
- Career Roadmap progress tracking
- Targeted interview question generation and interactive answering
- Context-grounded AI Career Coach messaging

---

## 9. Docker Deployment

Deploy the entire stack (PostgreSQL + FastAPI + Next.js) using Docker Compose:
```bash
docker-compose up --build
```
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8000`
- PostgreSQL: `localhost:5432`

---

## 10. Safety & Zero Fabrication Policy

The Resume Optimization engine adheres strictly to the **0% Fabrication Rule**:
- **Never fabricates** companies, metrics, dates, job titles, or technologies not present in the candidate's background.
- Only restyles, reorganizes, clarifies, and elevates existing achievements using strong action verbs and the XYZ impact formula.
- Target JD requirements absent in the candidate's resume are placed into the **Skill Gap Matrix** and **Career Roadmap** rather than falsified on the resume.

---

## 11. License

MIT License. Designed for professional software engineering and product portfolios.
