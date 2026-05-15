# Project 10: E-commerce Recommendation Engine

**Goal:** Design an agent that recommends products based on user queries, fusing RAG from catalogs and APIs, with cost monitoring in deployment.

## Overview
- **Pain Points:** Keyword-based search in e-commerce fails on conversational queries (e.g., "I need a gift for my tech-savvy mom").
- **Value & ROI:** Increases conversion rates by providing personalized, semantic recommendations. Demonstrates LLM cost tracking for production readiness.
- **Tech Stack:** Python, LangChain, Pinecone/Chroma, LiteLLM (cost tracking), Streamlit.

---

## Implementation Plan
> **Note to Agent:** Execute these tasks sequentially. Each subtask is designed to take < 5 minutes.

### Phase 1: Setup & Cost Tracking Configuration
- [ ] **Task 1.1: Project Setup**
  - Subtask: Create `requirements.txt` (`langchain`, `litellm`, `chromadb`, `streamlit`, `pandas`).
  - Subtask: Scaffold the directory.
- [ ] **Task 1.2: LiteLLM Integration**
  - Subtask: In `llm_config.py`, configure LiteLLM callbacks to log token usage and estimated cost per query to a local text file.

### Phase 2: Catalog Ingestion
- [ ] **Task 2.1: Mock Product Catalog**
  - Subtask: Create a `catalog.json` with 10 varied products (id, name, description, price, tags).
- [ ] **Task 2.2: Vector Search Setup**
  - Subtask: In `ingest.py`, read `catalog.json`, convert descriptions to Document objects, and store them in a local ChromaDB index.

### Phase 3: Recommendation Agent
- [ ] **Task 3.1: Query Parser**
  - Subtask: In `agent.py`, write an LLM chain that converts conversational input into search parameters (e.g., extracting max price, keywords).
- [ ] **Task 3.2: Generation Chain**
  - Subtask: Pass the retrieved product documents to the LLM to write a friendly recommendation response explaining *why* these products match the query.

### Phase 4: UI Development
- [ ] **Task 4.1: Streamlit App**
  - Subtask: In `app.py`, write a basic Streamlit interface with a text input for the user's query.
  - Subtask: Display the agent's friendly response and a grid of the recommended products.

### Phase 5: Verification
- [ ] **Task 5.1: Cost & Functionality Audit**
  - Subtask: Run `streamlit run app.py` and submit a query.
  - Subtask: Verify that `usage.log` correctly captured the tokens and cost of the transaction.