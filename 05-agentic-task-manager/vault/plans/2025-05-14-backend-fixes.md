# Backend Fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix event loop blocking, add error handling, validation, and CORS to the backend API.

**Architecture:** Refactor FastAPI endpoints to use asynchronous graph execution and standard middleware for CORS. Improve Pydantic models with Field validation.

**Tech Stack:** FastAPI, Pydantic, LangChain/LangGraph.

---

### Task 1: Add CORS Middleware

**Files:**
- Modify: `backend/main.py`

- [ ] **Step 1: Write the failing test**
Create a test to verify CORS headers are missing.
```python
import pytest
from fastapi.testclient import TestClient
from backend.main import app

def test_cors_headers():
    client = TestClient(app)
    response = client.options(
        "/chat",
        headers={
            "Origin": "http://localhost:3000",
            "Access-Control-Request-Method": "POST",
        },
    )
    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == "http://localhost:3000"
```

- [ ] **Step 2: Run test to verify it fails**
Run: `pytest backend/tests/test_main.py::test_cors_headers`
Expected: FAIL (headers not found)

- [ ] **Step 3: Add CORS middleware implementation**
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

- [ ] **Step 4: Run test to verify it passes**
Run: `pytest backend/tests/test_main.py::test_cors_headers`
Expected: PASS

- [ ] **Step 5: Commit**

---

### Task 2: Update ChatRequest with validation

**Files:**
- Modify: `backend/main.py`

- [ ] **Step 1: Write the failing test**
```python
def test_chat_invalid_input():
    client = TestClient(app)
    response = client.post("/chat", json={"message": "", "thread_id": ""})
    assert response.status_code == 422
```

- [ ] **Step 2: Run test to verify it fails**
Run: `pytest backend/tests/test_main.py::test_chat_invalid_input`
Expected: FAIL (returns 200 or 500 instead of 422)

- [ ] **Step 3: Add validation to ChatRequest**
```python
from pydantic import BaseModel, Field

class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1)
    thread_id: str = Field(..., min_length=1)
```

- [ ] **Step 4: Run test to verify it passes**
Run: `pytest backend/tests/test_main.py::test_chat_invalid_input`
Expected: PASS

- [ ] **Step 5: Commit**

---

### Task 3: Refactor /chat to use ainvoke and add error handling

**Files:**
- Modify: `backend/main.py`

- [ ] **Step 1: Write the failing test**
(This is harder to test synchronously, but we can mock the agent to fail)
```python
from unittest.mock import patch

def test_chat_error_handling():
    client = TestClient(app)
    with patch("backend.main.graph.ainvoke", side_effect=Exception("Agent failed")):
        response = client.post("/chat", json={"message": "hello", "thread_id": "1"})
        assert response.status_code == 500
        assert "Agent failed" in response.json()["detail"]
```

- [ ] **Step 2: Run test to verify it fails**
Expected: FAIL (likely 500 but without specific detail handling, or 200 if invoke is used instead of ainvoke and mocks are mismatched)

- [ ] **Step 3: Update /chat implementation**
```python
from fastapi import HTTPException

@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        config = {"configurable": {"thread_id": request.thread_id}}
        input_state = {"messages": [HumanMessage(content=request.message)]}
        
        # Process with graph asynchronously
        result = await graph.ainvoke(input_state, config=config)
        
        # Get the last message from the result
        last_message = result["messages"][-1]
        
        return {"reply": last_message.content}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
```

- [ ] **Step 4: Run test to verify it passes**
Run: `pytest backend/tests/test_main.py::test_chat_error_handling`
Expected: PASS

- [ ] **Step 5: Commit**
