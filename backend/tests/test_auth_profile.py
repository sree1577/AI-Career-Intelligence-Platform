import pytest


def test_auth_duplicate_email_rejected(client):
    payload = {
        "email": "duplicate@example.com",
        "password": "ValidPassword123!",
        "full_name": "Original User"
    }
    # First registration
    res1 = client.post("/api/auth/register", json=payload)
    assert res1.status_code == 201

    # Duplicate registration
    res2 = client.post("/api/auth/register", json=payload)
    assert res2.status_code == 400
    assert "already exists" in res2.json()["detail"].lower()


def test_auth_invalid_credentials(client):
    # Register a user
    client.post("/api/auth/register", json={
        "email": "validuser@example.com",
        "password": "CorrectPassword123!",
        "full_name": "Valid User"
    })

    # Wrong password
    res_wrong_pw = client.post("/api/auth/login", json={
        "email": "validuser@example.com",
        "password": "WrongPassword999!"
    })
    assert res_wrong_pw.status_code == 401
    assert "incorrect email or password" in res_wrong_pw.json()["detail"].lower()

    # Non-existent email
    res_no_user = client.post("/api/auth/login", json={
        "email": "nonexistent@example.com",
        "password": "SomePassword123!"
    })
    assert res_no_user.status_code == 401


def test_protected_routes_without_token(client):
    # Accessing protected routes without token must return 401
    assert client.get("/api/auth/me").status_code == 401
    assert client.get("/api/profile").status_code == 401
    assert client.get("/api/resumes").status_code == 401
    assert client.get("/api/jobs").status_code == 401
    assert client.get("/api/analysis").status_code == 401
    assert client.get("/api/dashboard").status_code == 401


def test_protected_routes_with_invalid_token(client):
    headers = {"Authorization": "Bearer invalid.malformed.token"}
    res = client.get("/api/auth/me", headers=headers)
    assert res.status_code == 401


def test_user_profile_crud(client):
    # Register & login
    client.post("/api/auth/register", json={
        "email": "profileuser@example.com",
        "password": "Password123!",
        "full_name": "Profile User"
    })
    login_res = client.post("/api/auth/login", json={
        "email": "profileuser@example.com",
        "password": "Password123!"
    })
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # 1. Get initial profile
    get_res = client.get("/api/profile", headers=headers)
    assert get_res.status_code == 200
    pdata = get_res.json()
    assert pdata["experience_level"] in ("Entry", None, "")

    # 2. Update profile
    update_res = client.put("/api/profile", json={
        "headline": "Lead AI Architect & Distributed Systems Engineer",
        "education": "Master of Science in Computer Science",
        "college": "Stanford University",
        "graduation_year": 2024,
        "experience_level": "Senior",
        "target_role": "Principal AI Architect",
        "technical_skills": ["Python", "FastAPI", "PyTorch", "Docker", "Kubernetes", "PostgreSQL"],
        "soft_skills": ["Leadership", "System Design", "Agile Mentorship"],
        "preferred_locations": ["San Francisco, CA", "Remote", "New York, NY"],
        "career_goals": "Scale AI Career Intelligence platform to 1M users.",
        "github_url": "https://github.com/profileuser",
        "linkedin_url": "https://linkedin.com/in/profileuser",
        "portfolio_url": "https://profileuser.dev"
    }, headers=headers)

    assert update_res.status_code == 200
    updated = update_res.json()
    assert updated["headline"] == "Lead AI Architect & Distributed Systems Engineer"
    assert updated["experience_level"] == "Senior"
    assert "PyTorch" in updated["technical_skills"]
    assert updated["graduation_year"] == 2024
    assert updated["github_url"] == "https://github.com/profileuser"

    # 3. Verify get profile returns the updated data
    verify_res = client.get("/api/profile", headers=headers)
    assert verify_res.status_code == 200
    assert verify_res.json()["headline"] == "Lead AI Architect & Distributed Systems Engineer"
