# Project 06: Hallucination-Resistant Q&A System

**Goal:** Construct a RAG-based question-answering tool that cross-verifies responses against indexed data, including prompt injection defenses and faithfulness metrics.

## Overview
- **Pain Points:** Standard LLMs hallucinate facts, leading to a loss of trust in enterprise QA systems.
- **Value & ROI:** Ensures 99% factual accuracy by implementing strict guardrails and cross-verification, making it safe for production use.
- **Tech Stack:** Python, LlamaIndex, Guardrails AI / NeMo Guardrails, Gemini API.

---

## Implementation Plan
> **Note to Agent:** Execute these tasks sequentially. Each subtask is designed to take < 5 minutes.

### Phase 1: Setup & Data Ingestion
- [x] **Task 1.1: Project Configuration**
  - Subtask: Create `requirements.txt` (`llama-index`, `guardrails-ai`, `openai`).
  - Subtask: Create a `data/` folder and add a mock company policy PDF or Markdown file.
- [x] **Task 1.2: Basic Retrieval Index**
  - Subtask: In `ingest.py`, write a script to load the `data/` folder and create a LlamaIndex VectorStoreIndex.

### Phase 2: Guardrails Implementation
- [x] **Task 2.1: Input Guardrails**
  - Subtask: In `guardrails.py`, define a Guardrails AI configuration to block prompt injection (e.g., checking for strings like "ignore all previous instructions").
  - Subtask: Write a test verifying that malicious inputs are rejected before hitting the LLM.

### Phase 3: QA Generation & Cross-Verification
- [x] **Task 3.1: Generation Chain**
  - Subtask: In `qa.py`, implement the retrieval and generation step using the index.
- [x] **Task 3.2: Faithfulness Check**
  - Subtask: Implement a secondary LLM call (LLM-as-a-judge) that takes the retrieved context and the generated answer, returning True if the answer is completely supported by the context, and False otherwise.

### Phase 4: Integration
- [x] **Task 4.1: Unified Pipeline**
  - Subtask: In `main.py`, combine the Input Guardrails -> Retrieval -> Generation -> Faithfulness Check into a single function `ask_question(query)`.
  - Subtask: If the faithfulness check fails, make the function return a standard "I don't have enough information" fallback.

### Phase 5: Testing
- [x] **Task 5.1: Validation Script**
  - Subtask: Write `test_pipeline.py`. Assert that a valid question gets a valid answer.
  - Subtask: Assert that a question completely outside the scope of the document triggers the fallback response.