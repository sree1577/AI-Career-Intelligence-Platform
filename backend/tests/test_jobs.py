import pytest
from backend.app.parsers.jd_parser import JobDescriptionParser


def test_jd_parser_rule_extraction():
    sample_jd = """
    Staff AI Engineer at OpenAI Innovations
    Location: San Francisco, CA (Hybrid)
    Experience: 5+ years of experience

    Requirements:
    - Strong Python and PyTorch proficiency.
    - Experience training Large Language Models (LLMs) and transformer architectures.
    - Deep understanding of CUDA, distributed GPU clusters, and Triton.
    - Bachelor's or Master's degree in Computer Science.

    Nice to have:
    - Contributions to open source machine learning repositories.
    - Experience with Rust and C++.

    Responsibilities:
    - Design and scale distributed LLM training pipelines.
    - Optimize inference latency on GPU clusters.
    - Collaborate with research teams to deploy state-of-the-art models.
    """

    parsed = JobDescriptionParser.parse(sample_jd)
    assert len(parsed["required_skills"]) >= 1 or len(parsed["technologies"]) >= 1
    assert len(parsed["responsibilities"]) >= 1
    assert "Python" in str(parsed["required_skills"]) or "Python" in str(parsed["technologies"]) or "PyTorch" in str(parsed["required_skills"])



def test_job_crud_endpoints(client):
    # Register & Login
    client.post("/api/auth/register", json={
        "email": "jobtest@example.com",
        "password": "Password123!",
        "full_name": "Job Test User"
    })
    login_res = client.post("/api/auth/login", json={
        "email": "jobtest@example.com",
        "password": "Password123!"
    })
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # 1. Create Job
    job_payload = {
        "title": "Senior Cloud Platform Engineer",
        "company": "NextGen Cloud",
        "location": "Remote",
        "raw_text": "Requirements: AWS, Kubernetes, Terraform, Go, CI/CD pipelines. 4+ years experience."
    }
    create_res = client.post("/api/jobs", json=job_payload, headers=headers)
    assert create_res.status_code == 201
    job = create_res.json()
    assert job["title"] == "Senior Cloud Platform Engineer"
    assert job["company"] == "NextGen Cloud"
    job_id = job["id"]

    # 2. List Jobs
    list_res = client.get("/api/jobs", headers=headers)
    assert list_res.status_code == 200
    jobs = list_res.json()
    assert len(jobs) >= 1
    assert jobs[0]["id"] == job_id

    # 3. Get Job by ID
    get_res = client.get(f"/api/jobs/{job_id}", headers=headers)
    assert get_res.status_code == 200
    assert get_res.json()["company"] == "NextGen Cloud"

    # 4. Delete Job
    del_res = client.delete(f"/api/jobs/{job_id}", headers=headers)
    assert del_res.status_code == 200

    # 5. Verify Deletion
    get_del = client.get(f"/api/jobs/{job_id}", headers=headers)
    assert get_del.status_code == 404
