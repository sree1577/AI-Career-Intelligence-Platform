import pytest
from backend.app.parsers.resume_parser import ResumeParser
from backend.app.parsers.document_parser import DocumentParser


def test_resume_parser_rule_extraction():
    sample_text = """
    Jane Smith
    jane.smith@example.com | (555) 123-4567 | San Francisco, CA
    https://github.com/janesmith | https://linkedin.com/in/janesmith

    SUMMARY
    Senior Full Stack Engineer with 6+ years of building web applications using React, Next.js, Python, and AWS.

    TECHNICAL SKILLS
    Languages: Python, TypeScript, JavaScript, SQL, HTML5, CSS3
    Frameworks: FastAPI, React, Next.js, Node.js, Django
    Tools & Cloud: Docker, Kubernetes, AWS, PostgreSQL, Redis, Git, CI/CD

    PROFESSIONAL EXPERIENCE
    Senior Software Engineer | Tech Innovators (2021 - Present)
    - Architected microservices serving 2M daily requests using FastAPI and PostgreSQL.
    - Improved page load performance by 45% with Next.js server-side rendering.
    - Mentored junior engineers and led code review best practices.

    EDUCATION
    B.S. in Computer Engineering, University of California, Berkeley (2019)
    """

    parsed = ResumeParser.parse(sample_text)
    assert parsed["name"] is not None
    assert "jane.smith@example.com" in str(parsed["contact"].get("email"))
    assert "github.com" in str(parsed["contact"].get("github"))
    assert len(parsed["skills"]) >= 5
    assert any("Python" in s["name"] for s in parsed["skills"])
    assert len(parsed["experience"]) >= 1
    assert len(parsed["education"]) >= 1


def test_document_parser_unsupported_file():
    # Unsupported binary content with non-txt extension should raise ValueError
    with pytest.raises(ValueError):
        DocumentParser.extract_text(b"\x00\xff\xfe\x12\x34\x56\x78", "unsupported.bin")



def test_resume_crud_endpoints(client):
    # Register & Login
    client.post("/api/auth/register", json={
        "email": "resumetest@example.com",
        "password": "Password123!",
        "full_name": "Resume Test User"
    })
    login_res = client.post("/api/auth/login", json={
        "email": "resumetest@example.com",
        "password": "Password123!"
    })
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # 1. Create Resume
    raw_text = """
    Jane Smith
    jane.smith@example.com
    Skills: Python, React, Docker, SQL, Git
    Experience: 3 years Software Engineer at Acme Corp.
    """
    create_res = client.post("/api/resumes", json={
        "title": "Jane Primary Resume",
        "raw_text": raw_text
    }, headers=headers)
    assert create_res.status_code == 201
    resume = create_res.json()
    assert resume["title"] == "Jane Primary Resume"
    resume_id = resume["id"]

    # 2. List Resumes
    list_res = client.get("/api/resumes", headers=headers)
    assert list_res.status_code == 200
    resumes = list_res.json()
    assert len(resumes) >= 1
    assert resumes[0]["id"] == resume_id

    # 3. Get Resume by ID
    get_res = client.get(f"/api/resumes/{resume_id}", headers=headers)
    assert get_res.status_code == 200
    assert get_res.json()["title"] == "Jane Primary Resume"

    # 4. Update Resume
    update_res = client.put(f"/api/resumes/{resume_id}", json={
        "title": "Jane Senior Resume 2026",
        "parsed_summary": "Updated summary highlighting cloud architecture skills."
    }, headers=headers)
    assert update_res.status_code == 200
    assert update_res.json()["title"] == "Jane Senior Resume 2026"
    assert update_res.json()["parsed_summary"] == "Updated summary highlighting cloud architecture skills."

    # 5. Delete Resume
    del_res = client.delete(f"/api/resumes/{resume_id}", headers=headers)
    assert del_res.status_code == 200

    # 6. Verify Deletion (Should return 404)
    get_del = client.get(f"/api/resumes/{resume_id}", headers=headers)
    assert get_del.status_code == 404
