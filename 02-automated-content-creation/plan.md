# Project 02: Automated Content Creation Workflow

**Goal:** Build an agentic pipeline that generates blog articles from topic prompts, incorporating RAG from multiple data sources and applying bias detection.

## Overview
- **Pain Points:** Creating high-quality, well-researched, and unbiased content consistently is slow and resource-intensive.
- **Value & ROI:** Accelerates content marketing by automating drafts while enforcing ethical guidelines, increasing output by 3x.
- **Tech Stack:** Python, LlamaIndex, ChromaDB/FAISS (local vector DB), HuggingFace Transformers (bias detection), OpenAI API.

---

## Current Status & Blockers
- **Status:** 100% Complete
- **Completed:** Environment setup, data ingestion logic, LLM generator and LLM reviewer implementation, pipeline orchestration, and end-to-end execution. Successfully migrated to Gemini-native embeddings and LLM-as-a-judge to bypass Python 3.14 compilation issues.
- **Blockers:** 
  - None.
- **Next Action:** Explore further enhancements or move to the next project.

---

## Implementation Plan
> **Note to Agent:** Execute these tasks sequentially. Each subtask is designed to take < 5 minutes.

### Phase 1: Environment & Mock Data
- [x] **Task 1.1: Project Setup**
  - Subtask: Create `requirements.txt` with `llama-index`, `chromadb`, `transformers`, `openai`, `python-dotenv`.
  - Subtask: Scaffold `main.py`, `ingestion.py`, `generator.py`, `reviewer.py`.
- [x] **Task 1.2: Mock Knowledge Base Setup**
  - Subtask: Create a `data/` folder and add 3 sample text files containing mock company background and product info.

### Phase 2: RAG Pipeline Integration
- [x] **Task 2.1: Document Ingestion**
  - Subtask: In `ingestion.py`, write code to load documents from the `data/` directory using LlamaIndex `SimpleDirectoryReader`.
  - Subtask: Create and persist a local vector index using ChromaDB or FAISS.
- [x] **Task 2.2: Retrieval Function**
  - Subtask: In `generator.py`, write a function to query the persisted index based on a topic string.

### Phase 3: Agent Creation
- [x] **Task 3.1: Content Generator Agent**
  - Subtask: In `generator.py`, define a prompt template that takes the retrieved context and the topic to draft an SEO-friendly blog post.
  - Subtask: Write the function `draft_article(topic)` that executes retrieval and LLM generation.
- [x] **Task 3.2: Bias Reviewer / Editor Agent**
  - Subtask: In `reviewer.py`, implement a local bias detection function using a lightweight HuggingFace pipeline (e.g., sentiment/toxicity analysis).
  - Subtask: If bias/toxicity is detected, formulate an LLM prompt to rewrite the offending sections to be neutral.

### Phase 4: Workflow Orchestration
- [x] **Task 4.1: Pipeline Integration**
  - Subtask: In `main.py`, create the `run_workflow(topic)` function that sequentially calls `draft_article` and then passes the draft to the reviewer.
  - Subtask: Save the final approved article to `output/blog_post.md`.

### Phase 5: Testing
- [x] **Task 5.1: End-to-End Test**
  - Subtask: Write a test script running a known controversial topic to ensure the reviewer catches and adjusts it.
  - Subtask: Verify the `output/blog_post.md` file format and tone.