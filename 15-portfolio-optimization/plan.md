# Project 15: Portfolio Optimization Simulator

**Goal:** Design an agent that analyzes financial data via RAG from APIs, applying design trade-offs for low-latency responses and scaling.

## Overview
- **Pain Points:** Financial analysts struggle to rapidly pull real-time stock data and cross-reference it with historical company context.
- **Value & ROI:** Automates preliminary fundamental analysis, providing lightning-fast summaries of stock performance.
- **Tech Stack:** Python, LangChain, `yfinance` (API), asyncio.

---

## Implementation Plan
> **Note to Agent:** Execute these tasks sequentially. Each subtask is designed to take < 5 minutes.

### Phase 1: Setup & API Integration
- [ ] **Task 1.1: Project Setup**
  - Subtask: Create `requirements.txt` (`langchain`, `yfinance`, `openai`, `asyncio`).
  - Subtask: Scaffold `data_fetcher.py`, `agent.py`, `main.py`.
- [ ] **Task 1.2: yfinance Wrapper**
  - Subtask: In `data_fetcher.py`, write an asynchronous function `get_stock_info(ticker)` that fetches the current price and 1-month history using `yfinance`.

### Phase 2: Mock RAG Context
- [ ] **Task 2.1: Company Profiles**
  - Subtask: Create a `data/` folder with a JSON file containing mock fundamental descriptions of 3 companies (e.g., AAPL, MSFT, TSLA).
  - Subtask: Write a simple dictionary lookup function to act as our fast "RAG" retrieval for company context.

### Phase 3: Analyzer Agent
- [ ] **Task 3.1: Synthesis Prompt**
  - Subtask: In `agent.py`, create a prompt: "Given the real-time data: {price_data} and the company profile: {company_context}, provide a 2-sentence investment summary."
  - Subtask: Create the LLM chain.

### Phase 4: Async Orchestration
- [ ] **Task 4.1: Parallel Execution**
  - Subtask: In `main.py`, use `asyncio.gather` to fetch the `yfinance` data and the local company profile data simultaneously to minimize latency.
  - Subtask: Pass the combined results to the analyzer agent.

### Phase 5: Verification
- [ ] **Task 5.1: Latency Test**
  - Subtask: Run the script for a target ticker (e.g., "AAPL").
  - Subtask: Print the execution time to the console to verify the low-latency async design.