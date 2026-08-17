import pytest


def test_analysis_not_found_errors(client):
    client.post("/api/auth/register", json={
        "email": "analysiserr@example.com",
        "password": "Password123!",
        "full_name": "Analysis Error User"
    })
    login_res = client.post("/api/auth/login", json={
        "email": "analysiserr@example.com",
        "password": "Password123!"
    })
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # Invalid resume_id and job_description_id should return 404
    res = client.post("/api/analysis", json={
        "resume_id": 99999,
        "job_description_id": 88888
    }, headers=headers)
    assert res.status_code == 404

    # Non-existent analysis detail should return 404
    res_detail = client.get("/api/analysis/99999", headers=headers)
    assert res_detail.status_code == 404


def test_analysis_sub_endpoints_and_deletion(client):
    # Register & Login
    client.post("/api/auth/register", json={
        "email": "analysissub@example.com",
        "password": "Password123!",
        "full_name": "Analysis Sub User"
    })
    login_res = client.post("/api/auth/login", json={
        "email": "analysissub@example.com",
        "password": "Password123!"
    })
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # Create Resume & JD
    r_res = client.post("/api/resumes", json={
        "title": "Sub Test Resume",
        "raw_text": "Skills: Python, React, PostgreSQL. Experience: 3 years."
    }, headers=headers)
    resume_id = r_res.json()["id"]

    j_res = client.post("/api/jobs", json={
        "title": "Python Developer",
        "company": "Tech Corp",
        "raw_text": "Requirements: Python, PostgreSQL, Docker, AWS."
    }, headers=headers)
    jd_id = j_res.json()["id"]

    # Run Analysis
    a_res = client.post("/api/analysis", json={
        "resume_id": resume_id,
        "job_description_id": jd_id
    }, headers=headers)
    assert a_res.status_code == 201
    analysis_id = a_res.json()["id"]

    # Test /match breakdown
    match_res = client.get(f"/api/analysis/{analysis_id}/match", headers=headers)
    assert match_res.status_code == 200
    assert "overall_match_score" in match_res.json()

    # Test /skills breakdown
    skills_res = client.get(f"/api/analysis/{analysis_id}/skills", headers=headers)
    assert skills_res.status_code == 200
    assert "strong_matches" in skills_res.json()

    # Test /recommendations breakdown
    recs_res = client.get(f"/api/analysis/{analysis_id}/recommendations", headers=headers)
    assert recs_res.status_code == 200
    assert "recommendations" in recs_res.json()

    # Test /optimize-resume
    opt_res = client.post(f"/api/analysis/{analysis_id}/optimize-resume", headers=headers)
    assert opt_res.status_code == 200
    assert "sections" in opt_res.json()
    assert "safety_guarantee" in opt_res.json()

    # Test Analysis deletion
    del_res = client.delete(f"/api/analysis/{analysis_id}", headers=headers)
    assert del_res.status_code == 200
    assert del_res.json()["message"] == "Analysis deleted successfully."

    # Verify 404 after deletion
    assert client.get(f"/api/analysis/{analysis_id}", headers=headers).status_code == 404
