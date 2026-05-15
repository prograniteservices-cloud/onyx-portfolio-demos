# Design Spec: Multi-Source Data Fusion Analyzer

**Date:** Tuesday, May 5, 2026
**Topic:** Project 04 - Multi-Source Data Fusion Analyzer
**Goal:** Design an agent that merges insights from diverse sources (Wikipedia API and local PDF files) using a custom-implemented Reciprocal Rank Fusion (RRF) hybrid search algorithm.

## Overview
Analysts manually aggregate data from different formats (PDFs, structured DBs, live APIs) to form a cohesive picture. This project automates data fusion, enabling rapid cross-referencing and comprehensive analysis, saving hours per report.

## Architecture
1. **Data Ingestion:**
   - **Local Documents:** Uses `PyPDF2` to read mock PDF reports from a `data/` folder. Text is chunked and stored in:
     - A local **Vector Store** (ChromaDB) using `models/gemini-embedding-2`.
     - A local **Keyword Store** (Simple BM25 index via `rank_bm25`).
   - **Live API:** When a query is initiated, the system fetches real-time summaries from the **Wikipedia API**.

2. **Hybrid Retrieval (RRF):**
   - Implements a manual **Reciprocal Rank Fusion (RRF)** algorithm to combine results from the Vector and Keyword stores.
   - This ensures that results appearing high in both search methods are prioritized, providing superior relevance over either method alone.

3. **Fusion Synthesis:**
   - A LangChain-orchestrated agent using `gemini-2.5-flash` takes the top-ranked fused documents AND the live Wikipedia context.
   - The agent synthesizes these disparate sources into a single, comprehensive Markdown analysis report.

4. **Interface:**
   - A **FastAPI** backend exposes a `/analyze` POST endpoint for programmatic access.

## Tech Stack
- **Frameworks:** `FastAPI`, `LangChain`.
- **LLM/Embeddings:** `gemini-2.5-flash`, `models/gemini-embedding-2` (via Gemini API).
- **Storage:** `chromadb` (Vector), `rank_bm25` (Keyword/BM25).
- **Data Parsing:** `PyPDF2`, `wikipedia` (Python package).
- **Environment:** `python-dotenv`.

## Data Flow
1. User sends `query` to `/analyze`.
2. Backend triggers parallel fetching:
   - Search local documents via Hybrid (Vector + BM25) -> RRF Re-ranking.
   - Search Wikipedia for the `query`.
3. Context from both sources is passed to Gemini.
4. Gemini generates a "Fusion Report".
5. API returns the report in Markdown format.

## Testing Strategy
- **Unit Tests:** Verify the RRF algorithm correctly re-ranks a known set of scores.
- **Integration Test:** Hit the `/analyze` endpoint with a query like "History of AI vs internal TechNova reports" and verify both Wikipedia and local PDF data are present in the final output.
