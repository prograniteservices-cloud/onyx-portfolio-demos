# Multi-Source Data Fusion Analyzer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an agent that merges insights from Wikipedia and local PDFs using a custom Reciprocal Rank Fusion (RRF) hybrid search.

**Architecture:** A FastAPI backend orchestrates a multi-source retrieval pipeline. Local PDFs are indexed in both ChromaDB (vector) and BM25 (keyword). A custom RRF algorithm re-ranks these results, which are then fused with real-time Wikipedia data by a Gemini-powered synthesis agent.

**Tech Stack:** FastAPI, LangChain, Gemini API, ChromaDB, Rank-BM25, PyPDF2, Wikipedia.

---

### Phase 1: Environment & Data Preparation

**Files:**
- Create: `Portfolio/04-multi-source-data-fusion/requirements.txt`
- Create: `Portfolio/04-multi-source-data-fusion/.env.local`
- Create: `Portfolio/04-multi-source-data-fusion/data/mock_report.txt`

- [ ] **Step 1: Create requirements.txt**
```text
fastapi
uvicorn
langchain
langchain-google-genai
langchain-chroma
rank_bm25
pypdf2
wikipedia
python-dotenv
```

- [ ] **Step 2: Create .env.local**
```text
GEMINI_API_KEY=your_google_ai_studio_key_here
GOOGLE_API_KEY=your_google_ai_studio_key_here
```

- [ ] **Step 3: Create mock report data**
(We will use text files for simplicity in the RAG ingestion test, then move to PDF if needed).
`data/internal_ai_report.txt`:
"TechNova Solutions Internal Report 2025: Our internal tests show that Gemini-2.5-Flash has a 15% lower latency than previous generations when handling RRF-based retrieval tasks. We have deployed this across all our SEO Presence Hub clusters."

---

### Phase 2: Dual-Indexing (Vector + BM25)

**Files:**
- Create: `Portfolio/04-multi-source-data-fusion/core/ingest.py`

- [ ] **Step 1: Implement PDF/Text loader and Vector Indexing**
In `ingest.py`, write a function `index_local_docs()` that reads the `data/` folder, chunks text, and populates a ChromaDB collection using `GoogleGenerativeAIEmbeddings`.

- [ ] **Step 2: Implement BM25 Indexing**
In `ingest.py`, add logic to initialize a `BM25Okapi` instance using the same document chunks. Persist this index (or keep it in memory for the prototype).

---

### Phase 3: Custom RRF Algorithm

**Files:**
- Create: `Portfolio/04-multi-source-data-fusion/core/rrf.py`
- Create: `Portfolio/04-multi-source-data-fusion/tests/test_rrf.py`

- [ ] **Step 1: Write the RRF scoring function**
```python
def reciprocal_rank_fusion(vector_results, bm25_results, k=60):
    # vector_results: list of (doc_id, score)
    # bm25_results: list of (doc_id, score)
    # Returns a fused ranking
    pass
```

- [ ] **Step 2: Write unit tests for RRF**
Ensure that a document appearing in both lists gets a higher rank than one appearing only in one.

---

### Phase 4: Wikipedia & Synthesis Agent

**Files:**
- Create: `Portfolio/04-multi-source-data-fusion/core/agent.py`

- [ ] **Step 1: Implement Wikipedia Tool**
Use the `wikipedia` package to fetch a summary for a given query.

- [ ] **Step 2: Implement Synthesis Prompt**
Write a prompt that takes `Wikipedia Summary` and `Fused Local Context` and instructs Gemini to "Analyze and fuse these sources into a consolidated report."

---

### Phase 5: FastAPI Backend & Integration

**Files:**
- Create: `Portfolio/04-multi-source-data-fusion/api/main.py`
- Create: `Portfolio/04-multi-source-data-fusion/tests/test_integration.py`

- [ ] **Step 1: Create /analyze endpoint**
Expose a POST endpoint that triggers the full pipeline: Hybrid Retrieval -> Wikipedia Fetch -> Synthesis -> Response.

- [ ] **Step 2: Run Integration Test**
Hit the endpoint with "Gemini latency benchmarks" and verify the output includes both internal TechNova data and Wikipedia AI history.
