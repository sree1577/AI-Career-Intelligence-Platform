def test_register_and_login(client):
    # Register
    reg_res = client.post("/api/auth/register", json={
        "email": "engineer@example.com",
        "password": "StrongPassword123!",
        "full_name": "Senior Software Engineer"
    })
    assert reg_res.status_code == 201
    reg_data = reg_res.json()
    assert reg_data["email"] == "engineer@example.com"
    assert reg_data["full_name"] == "Senior Software Engineer"

    # Login
    login_res = client.post("/api/auth/login", json={
        "email": "engineer@example.com",
        "password": "StrongPassword123!"
    })
    assert login_res.status_code == 200
    token_data = login_res.json()
    assert "access_token" in token_data
    token = token_data["access_token"]

    # Verify protected route /api/auth/me
    me_res = client.get("/api/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert me_res.status_code == 200
    assert me_res.json()["email"] == "engineer@example.com"
