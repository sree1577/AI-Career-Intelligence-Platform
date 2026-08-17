from unittest.mock import MagicMock, patch
import pytest
from backend.app.core.config import settings
from backend.app.services.email_service import EmailService


def test_welcome_email_content():
    html = EmailService.get_welcome_email_html("John Doe", "http://localhost:3000")
    text = EmailService.get_welcome_email_text("John Doe", "http://localhost:3000")

    assert "John Doe" in html
    assert "AI Career Intelligence" in html
    assert "AI Resume Parser" in html
    assert "Job Matching" in html
    assert "http://localhost:3000/onboarding" in html

    assert "John Doe" in text
    assert "http://localhost:3000/dashboard" in text
    assert "AI Mock Interviewer" in text


def test_send_welcome_email_mock_mode(monkeypatch):
    monkeypatch.setattr(settings, "SMTP_HOST", "")
    monkeypatch.setattr(settings, "EMAIL_ENABLED", True)

    result = EmailService.send_welcome_email("testuser@example.com", "Test User")
    assert result is True


def test_send_welcome_email_disabled(monkeypatch):
    monkeypatch.setattr(settings, "EMAIL_ENABLED", False)

    result = EmailService.send_welcome_email("disabled@example.com", "Disabled User")
    assert result is True


def test_send_welcome_email_smtp_success(monkeypatch):
    monkeypatch.setattr(settings, "SMTP_HOST", "smtp.testserver.com")
    monkeypatch.setattr(settings, "SMTP_PORT", 587)
    monkeypatch.setattr(settings, "SMTP_USER", "user@testserver.com")
    monkeypatch.setattr(settings, "SMTP_PASSWORD", "testpass")
    monkeypatch.setattr(settings, "SMTP_TLS", True)
    monkeypatch.setattr(settings, "SMTP_SSL", False)
    monkeypatch.setattr(settings, "EMAIL_ENABLED", True)

    mock_smtp_instance = MagicMock()
    with patch("smtplib.SMTP", return_value=mock_smtp_instance) as mock_smtp:
        result = EmailService.send_welcome_email("recipient@example.com", "Jane Doe")
        assert result is True
        mock_smtp.assert_called_once_with("smtp.testserver.com", 587, timeout=15)
        mock_smtp_instance.starttls.assert_called_once()
        mock_smtp_instance.login.assert_called_once_with("user@testserver.com", "testpass")
        mock_smtp_instance.sendmail.assert_called_once()
        mock_smtp_instance.quit.assert_called_once()


def test_send_welcome_email_smtp_failure_graceful(monkeypatch):
    monkeypatch.setattr(settings, "SMTP_HOST", "smtp.testserver.com")
    monkeypatch.setattr(settings, "EMAIL_ENABLED", True)

    with patch("smtplib.SMTP", side_effect=Exception("Connection refused")):
        result = EmailService.send_welcome_email("recipient@example.com", "Jane Doe")
        # Should gracefully return False instead of raising an unhandled exception
        assert result is False


def test_registration_triggers_welcome_email(client):
    with patch.object(EmailService, "send_welcome_email", return_value=True) as mock_send:
        res = client.post("/api/auth/register", json={
            "email": "welcometest@example.com",
            "password": "Password123!",
            "full_name": "Welcome Test User"
        })
        assert res.status_code == 201
        data = res.json()
        assert data["email"] == "welcometest@example.com"
        assert data["full_name"] == "Welcome Test User"

        # Verify send_welcome_email was invoked with correct arguments in background task
        mock_send.assert_called_once_with(
            recipient_email="welcometest@example.com",
            recipient_name="Welcome Test User"
        )
