# Project 11: Secure Document Analyzer

**Goal:** Implement a RAG pipeline for analyzing sensitive documents, incorporating data privacy measures and audit trails for compliance.

## Overview
- **Pain Points:** Enterprises hesitate to use LLMs on sensitive internal documents (e.g., HR, legal, financial) due to data leakage fears.
- **Value & ROI:** Enables safe analysis of proprietary data, ensuring zero data leakage and strict compliance tracking.
- **Tech Stack:** Python, LlamaIndex, Presidio (for PII redaction), Ollama (Local LLM), SQLite (Audit Logging).

---

## Implementation Plan
> **Note to Agent:** Execute these tasks sequentially. Each subtask is designed to take < 5 minutes.

### Phase 1: Local Environment Setup
- [ ] **Task 1.1: Project Config**
  - Subtask: Create `requirements.txt` (`llama-index`, `presidio-analyzer`, `presidio-anonymizer`, `sqlite3`).
  - Subtask: Create a `data/` folder containing a mock HR contract with fake names and SSNs.

### Phase 2: PII Redaction
- [ ] **Task 2.1: Presidio Setup**
  - Subtask: In `redact.py`, initialize the Presidio Analyzer and Anonymizer to mask PERSON, PHONE_NUMBER, and EMAIL_ADDRESS entities.
  - Subtask: Write a test verifying that passing a string with a name outputs a string with `<PERSON>`.

### Phase 3: Secure RAG Pipeline
- [ ] **Task 3.1: Document Ingestion**
  - Subtask: In `ingest.py`, read the files from `data/`, pass them through `redact.py`, and then store the *redacted* text into a local FAISS/Chroma DB.
- [ ] **Task 3.2: Local LLM Configuration**
  - Subtask: In `analyzer.py`, configure LlamaIndex to use a local LLM via Ollama (e.g., `llama3` or `mistral`) ensuring no API calls leave the machine.

### Phase 4: Audit Logging
- [ ] **Task 4.1: Database Setup**
  - Subtask: In `audit.py`, initialize a SQLite DB table `audit_logs` (timestamp, user, query, redactions_applied).
- [ ] **Task 4.2: Logging Wrapper**
  - Subtask: Write a function `log_query(user, query)` that inserts a record before executing the RAG chain.

### Phase 5: Integration
- [ ] **Task 5.1: CLI App**
  - Subtask: In `main.py`, create a script that takes a user query, logs it, queries the local LLM using the redacted index, and prints the answer.
  - Subtask: Run the CLI script to verify end-to-end functionality.