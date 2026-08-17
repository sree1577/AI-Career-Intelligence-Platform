import pytest
from backend.app.core.config import settings
from backend.app.storage.local_storage import LocalStorageProvider


def test_health_check_endpoint(client):
    res = client.get("/")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "healthy"
    assert data["app"] == settings.PROJECT_NAME


def test_settings_endpoints(client):
    # Register & Login
    client.post("/api/auth/register", json={
        "email": "settingstest@example.com",
        "password": "Password123!",
        "full_name": "Settings Test User"
    })
    login_res = client.post("/api/auth/login", json={
        "email": "settingstest@example.com",
        "password": "Password123!"
    })
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # 1. Get settings
    get_res = client.get("/api/settings", headers=headers)
    assert get_res.status_code == 200
    settings_data = get_res.json()
    assert "theme" in settings_data
    assert "ai_provider" in settings_data

    # 2. Update settings
    put_res = client.put("/api/settings", json={
        "theme": "dark-indigo",
        "ai_provider": "demo",
        "email_notifications": True
    }, headers=headers)
    assert put_res.status_code == 200
    assert put_res.json()["status"] == "success"
    assert put_res.json()["theme"] == "dark-indigo"


@pytest.mark.anyio
async def test_local_storage_provider(tmp_path):
    storage = LocalStorageProvider(base_dir=str(tmp_path))
    content = b"Sample resume PDF/DOCX binary stream"
    
    # Save file
    file_path = await storage.save_file(file_content=content, filename="test_resume.pdf")
    assert file_path is not None

    # Read file
    read_bytes = await storage.get_file(file_path)
    assert read_bytes == content

    # Delete file
    deleted = await storage.delete_file(file_path)
    assert deleted is True
    
    # Verify file is deleted
    assert await storage.get_file(file_path) is None

