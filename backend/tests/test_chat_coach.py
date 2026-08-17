import pytest


def test_chat_sessions_and_messaging(client):
    # Register & Login
    client.post("/api/auth/register", json={
        "email": "chattest@example.com",
        "password": "Password123!",
        "full_name": "Chat Test User"
    })
    login_res = client.post("/api/auth/login", json={
        "email": "chattest@example.com",
        "password": "Password123!"
    })
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # 1. Create a standalone chat session (without analysis_id)
    create_session_res = client.post("/api/chat/sessions", json={}, headers=headers)
    assert create_session_res.status_code == 200
    session_data = create_session_res.json()
    session_id = session_data["id"]
    assert session_id is not None

    # 2. Send a user message to the coach
    msg_payload = {"content": "Hello! How can I prepare for a Senior Backend Engineering interview?"}
    send_res = client.post(f"/api/chat/sessions/{session_id}/messages", json=msg_payload, headers=headers)
    assert send_res.status_code == 200
    assistant_msg = send_res.json()
    assert assistant_msg["role"] == "assistant"
    assert len(assistant_msg["content"]) > 10

    # 3. Retrieve session with its messages
    session_res = client.get(f"/api/chat/sessions/{session_id}", headers=headers)
    assert session_res.status_code == 200
    session_info = session_res.json()
    assert len(session_info["messages"]) >= 2  # user message and assistant reply

    # 4. List all chat sessions for user
    sessions_list_res = client.get("/api/chat/sessions", headers=headers)
    assert sessions_list_res.status_code == 200
    sessions = sessions_list_res.json()
    assert len(sessions) >= 1

    # 5. Delete chat session
    del_res = client.delete(f"/api/chat/sessions/{session_id}", headers=headers)
    assert del_res.status_code == 200

    # 6. Verify deleted session returns 404
    assert client.get(f"/api/chat/sessions/{session_id}", headers=headers).status_code == 404

