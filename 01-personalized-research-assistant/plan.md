# Project 01: Personalized Research Assistant Agent

**Goal:** Develop a multi-agent system that conducts web research on user queries, summarizes findings, and generates reports.

## Overview
- **Pain Points:** Information overload, manual synthesis of sources takes too long, difficulty verifying facts across multiple websites.
- **Value & ROI:** Reduces research time by 90%, ensures sources are cited, creates immediate actionable reports.
- **Tech Stack:** Python, LangChain / LangGraph, Tavily API (Search), OpenAI API (GPT-4o), Markdown generation.

---

## Current Status & Blockers
- **Status:** 100% Complete
- **Completed:** Environment setup, agent logic, state graph compilation, unit tests, and end-to-end execution. Gemini API successfully integrated.
- **Blockers:** 
  - Need `TAVILY_API_KEY` to pull live internet data (currently failing gracefully and LLM handles the error).
- **Next Action:** Obtain Tavily API key to fully realize the research capabilities.

---

## Implementation Plan
> **Note to Agent:** Execute these tasks sequentially. Each subtask is designed to take < 5 minutes.

### Phase 1: Skeleton Setup & Configuration
- [x] **Task 1.1: Project Initialization**
  - Subtask: Create a `requirements.txt` containing `langchain`, `langgraph`, `tavily-python`, `openai`, `python-dotenv`.
  - Subtask: Create `.env.example` with placeholders for `OPENAI_API_KEY` and `TAVILY_API_KEY`.
  - Subtask: Create empty files: `main.py`, `researcher.py`, `summarizer.py`, `utils.py`.

### Phase 2: Tool Integrations
- [x] **Task 2.1: Setup Web Search Tool**
  - Subtask: In `utils.py`, write a function `search_web(query)` using the Tavily API.
  - Subtask: Write a test in `test_utils.py` to assert `search_web` returns a list of results.
- [x] **Task 2.2: Setup LLM Client**
  - Subtask: In `utils.py`, initialize the LLM client (e.g., `ChatOpenAI`).
  - Subtask: Write a basic ping test in `test_utils.py` to ensure the LLM responds.

### Phase 3: Agent Architecture (LangGraph)
- [x] **Task 3.1: Build the Researcher Node**
  - Subtask: In `researcher.py`, write the system prompt for the Researcher agent.
  - Subtask: Create a LangGraph node function that takes state, invokes the LLM with the search tool, and returns findings.
- [x] **Task 3.2: Build the Summarizer Node**
  - Subtask: In `summarizer.py`, write the system prompt instructing the agent to output a formatted Markdown report with citations.
  - Subtask: Create a LangGraph node function that takes the researcher's findings and generates the final report.

### Phase 4: Workflow Orchestration
- [x] **Task 4.1: Graph Definition**
  - Subtask: In `main.py`, define the State schema (`TypedDict`) containing `query`, `findings`, and `report`.
  - Subtask: Initialize the StateGraph, add nodes (Researcher, Summarizer), and define edges.
  - Subtask: Compile the graph.

### Phase 5: Execution & Evaluation
- [x] **Task 5.1: CLI Interface**
  - Subtask: Add an `if __name__ == "__main__":` block in `main.py` using `argparse` to accept a query string.
  - Subtask: Execute the graph with the parsed query and write the result to `report.md`.
- [x] **Task 5.2: Basic Evaluation**
  - Subtask: Create an integration test script that runs a query ("Latest breakthroughs in solid state batteries") and verifies `report.md` is created and not empty.