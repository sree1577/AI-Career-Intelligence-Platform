def test_complete_career_intelligence_flow(client):
    # 1. Register & Login
    client.post("/api/auth/register", json={
        "email": "candidate@example.com",
        "password": "Password123!",
        "full_name": "Alex Developer"
    })
    login_res = client.post("/api/auth/login", json={
        "email": "candidate@example.com",
        "password": "Password123!"
    })
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # 2. Create Resume
    sample_resume_text = """
Alex Developer
Email: alex@example.com | Phone: +1 555-0199 | github.com/alexdev | linkedin.com/in/alexdev

PROFESSIONAL SUMMARY
Backend Engineer with 3 years of experience specializing in Python, FastAPI, and PostgreSQL.

SKILLS
Technical Skills: Python, FastAPI, PostgreSQL, REST APIs, Git, Docker, SQL, Linux

EXPERIENCE
Software Engineer | CloudTech Solutions (2022 - Present)
- Designed and maintained scalable REST APIs using FastAPI and PostgreSQL.
- Optimized query execution speeds by 30% and implemented automated testing.
- Collaborated with engineering teams using Git and Agile methodologies.

PROJECTS
High-Throughput Task Service
- Developed asynchronous task distribution engine with Python and PostgreSQL.

EDUCATION
Bachelor of Science in Computer Science | Tech University (2022)
"""
    resume_res = client.post("/api/resumes", json={
        "title": "Alex Dev Resume",
        "raw_text": sample_resume_text
    }, headers=headers)
    assert resume_res.status_code == 201
    resume_data = resume_res.json()
    assert resume_data["id"] is not None
    resume_id = resume_data["id"]

    # 3. Create Job Description
    sample_jd_text = """
Senior Backend Engineer at CloudScale Innovations
Location: Remote

ABOUT THE ROLE
We are seeking an experienced Backend Engineer to build resilient distributed services.

REQUIRED QUALIFICATIONS
- Strong proficiency in Python and FastAPI.
- Experience with PostgreSQL and relational schema design.
- Hands-on experience with Docker containerization and AWS cloud deployments.
- In-depth understanding of Redis caching and distributed systems.

RESPONSIBILITIES
- Design, build, and maintain high-performance REST APIs.
- Optimize database performance and query efficiency.
- Deploy microservices to AWS using containerized workflows.
- Collaborate across cross-functional product and engineering teams.
"""
    jd_res = client.post("/api/jobs", json={
        "title": "Senior Backend Engineer",
        "company": "CloudScale Innovations",
        "location": "Remote",
        "raw_text": sample_jd_text
    }, headers=headers)
    assert jd_res.status_code == 201
    jd_data = jd_res.json()
    assert jd_data["id"] is not None
    jd_id = jd_data["id"]

    # 4. Run Analysis
    analysis_res = client.post("/api/analysis", json={
        "resume_id": resume_id,
        "job_description_id": jd_id
    }, headers=headers)
    assert analysis_res.status_code == 201
    analysis_data = analysis_res.json()
    analysis_id = analysis_data["id"]

    # Check scores
    assert analysis_data["overall_match_score"] > 0
    assert analysis_data["ats_score"] > 0
    assert analysis_data["technical_skill_score"] > 0
    assert len(analysis_data["strong_matches"]) > 0
    assert len(analysis_data["missing_skills"]) > 0
    assert len(analysis_data["responsibility_alignments"]) > 0
    assert len(analysis_data["recommendations"]) > 0
    assert len(analysis_data["optimizations"]) > 0

    # 5. Check Roadmap API
    roadmaps_res = client.get("/api/roadmap", headers=headers)
    assert roadmaps_res.status_code == 200
    roadmaps = roadmaps_res.json()
    assert len(roadmaps) > 0
    first_item = roadmaps[0]["items"][0]
    
    # Update roadmap item status
    patch_res = client.patch(f"/api/roadmap/items/{first_item['id']}", json={
        "status": "In Progress"
    }, headers=headers)
    assert patch_res.status_code == 200
    assert patch_res.json()["status"] == "In Progress"

    # 6. Check Interview Sessions API
    interviews_res = client.get("/api/interviews", headers=headers)
    assert interviews_res.status_code == 200
    interviews = interviews_res.json()
    assert len(interviews) > 0
    q = interviews[0]["questions"][0]

    # Practice / answer question
    ans_res = client.patch(f"/api/interviews/questions/{q['id']}", json={
        "user_answer": "I handle database connections using dependency injection and context managers.",
        "is_bookmarked": True,
        "is_practiced": True
    }, headers=headers)
    assert ans_res.status_code == 200
    assert ans_res.json()["is_practiced"] is True

    # 7. Check AI Career Coach Chat API
    chat_session_res = client.post("/api/chat/sessions", json={
        "analysis_id": analysis_id
    }, headers=headers)
    assert chat_session_res.status_code == 200
    chat_session_id = chat_session_res.json()["id"]

    msg_res = client.post(f"/api/chat/sessions/{chat_session_id}/messages", json={
        "content": "Why is my match score what it is?"
    }, headers=headers)
    assert msg_res.status_code == 200
    msg_data = msg_res.json()
    assert msg_data["role"] == "assistant"
    assert len(msg_data["content"]) > 20

    # 8. Check Dashboard Aggregation API
    dashboard_res = client.get("/api/dashboard", headers=headers)
    assert dashboard_res.status_code == 200
    dash_data = dashboard_res.json()
    assert dash_data["stats"]["total_resumes"] >= 1
    assert dash_data["stats"]["total_jobs"] >= 1
    assert dash_data["stats"]["total_analyses"] >= 1
    assert dash_data["active_analysis"]["id"] == analysis_id
