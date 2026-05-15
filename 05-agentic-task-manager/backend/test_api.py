import os
# Set dummy key BEFORE importing anything that might use it
os.environ["GOOGLE_API_KEY"] = "dummy_key"

from fastapi.testclient import TestClient
from unittest.mock import patch, MagicMock
import pytest

# Now we can patch it safely
with patch("backend.graph.get_graph") as mock_get_graph:
    mock_graph = MagicMock()
    mock_get_graph.return_value = mock_graph
    from backend.main import app

client = TestClient(app)

def test_chat_endpoint():
    # Setup mock response
    mock_response = MagicMock()
    mock_response.content = "Mocked reply from Onyx"
    # Use AsyncMock for ainvoke
    from unittest.mock import AsyncMock
    mock_graph.ainvoke = AsyncMock(return_value={"messages": [mock_response]})
    
    payload = {"message": "Hello Onyx", "thread_id": "test_thread_123"}
    response = client.post("/chat", json=payload)
    
    assert response.status_code == 200
    data = response.json()
    assert data["reply"] == "Mocked reply from Onyx"
    
    # Verify graph was called correctly
    mock_graph.ainvoke.assert_called_once()
    args, kwargs = mock_graph.ainvoke.call_args
    assert args[0]["messages"][0].content == "Hello Onyx"
    assert kwargs["config"]["configurable"]["thread_id"] == "test_thread_123"

def test_chat_error_handling():
    from unittest.mock import AsyncMock
    mock_graph.ainvoke = AsyncMock(side_effect=Exception("Agent failed"))
    
    response = client.post("/chat", json={"message": "hello", "thread_id": "1"})
    assert response.status_code == 500
    assert "Agent failed" in response.json()["detail"]

def test_cors_headers():
    response = client.options(
        "/chat",
        headers={
            "Origin": "http://localhost:3000",
            "Access-Control-Request-Method": "POST",
        },
    )
    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == "http://localhost:3000"

def test_chat_invalid_input():
    response = client.post("/chat", json={"message": "", "thread_id": ""})
    assert response.status_code == 422
