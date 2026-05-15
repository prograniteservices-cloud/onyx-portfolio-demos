# Project 19: Virtual Meeting Assistant

**Goal:** Build an agent that transcribes and summarizes meetings, integrating RAG for action item follow-ups.

## Overview
- **Pain Points:** Missing action items from previous meetings and spending hours typing out minutes.
- **Value & ROI:** Automates meeting documentation and ensures continuity across recurring meetings.
- **Tech Stack:** Python, OpenAI (Whisper + GPT-4o), ChromaDB.

---

## Implementation Plan
> **Note to Agent:** Execute these tasks sequentially. Each subtask is designed to take < 5 minutes.

### Phase 1: Setup & Audio Ingestion
- [ ] **Task 1.1: Project Setup**
  - Subtask: Create `requirements.txt` (`openai`, `chromadb`, `langchain`).
  - Subtask: Create a `data/` folder with a mock text transcript (to save API costs on Whisper during dev).

### Phase 2: RAG Context Setup
- [ ] **Task 2.1: Historical Meetings Index**
  - Subtask: In `db.py`, create a ChromaDB index containing transcripts and action items from "Last Week's Meeting".

### Phase 3: Extraction Agent
- [ ] **Task 3.1: Summarization & Action Items**
  - Subtask: In `extractor.py`, write an LLM chain that takes the current transcript, extracts the main points, and lists Action Items.

### Phase 4: Cross-Referencing Agent
- [ ] **Task 4.1: Status Update Check**
  - Subtask: In `agent.py`, query the DB for last week's action items.
  - Subtask: Prompt the LLM to cross-reference the new transcript against last week's items to output a "Status of past action items" section.

### Phase 5: Output Generation
- [ ] **Task 5.1: Final Report**
  - Subtask: In `main.py`, combine the summary, new action items, and past status into a formatted `minutes.md` file. Run and verify.