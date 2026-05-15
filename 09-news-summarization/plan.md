# Project 09: News Summarization and Fact-Checker

**Goal:** Create an agentic system that summarizes daily news, integrates toxicity detection, and evaluates summaries using precision/recall benchmarks.

## Overview
- **Pain Points:** Reading raw news feeds is time-consuming, and AI-generated summaries can sometimes drop critical context or introduce bias.
- **Value & ROI:** Demonstrates quantitative evaluation (Ragas) of generative output, a highly sought-after skill in enterprise AI deployments.
- **Tech Stack:** Python, NewsAPI, HuggingFace (Toxicity), Ragas (Evaluation metrics), OpenAI.

---

## Implementation Plan
> **Note to Agent:** Execute these tasks sequentially. Each subtask is designed to take < 5 minutes.

### Phase 1: Setup & Data Fetching
- [ ] **Task 1.1: Initialization**
  - Subtask: Create `requirements.txt` (`requests`, `openai`, `ragas`, `transformers`, `pandas`).
  - Subtask: Scaffold project structure.
- [ ] **Task 1.2: News Fetcher**
  - Subtask: In `fetcher.py`, write a function using `requests` to pull 5 recent articles from a public News API (or use mock JSON data).

### Phase 2: Summarization & Toxicity Filter
- [ ] **Task 2.1: Summarization Agent**
  - Subtask: In `summarizer.py`, write an LLM chain that distills an article into 3 bullet points.
- [ ] **Task 2.2: Toxicity Check**
  - Subtask: In `filters.py`, implement a local HuggingFace pipeline for toxicity/sentiment. If the score is too high, flag the article to be skipped.

### Phase 3: Fact-Checking / Cross-Referencing
- [ ] **Task 3.1: Fact-Checker Prompt**
  - Subtask: In `checker.py`, create a prompt that compares the generated summary against the original article text, returning a JSON `{ "is_accurate": true/false }`.

### Phase 4: Evaluation Metrics (Ragas)
- [ ] **Task 4.1: Setting up Ragas**
  - Subtask: In `evaluate.py`, configure Ragas metrics for `answer_relevancy` and `faithfulness`.
  - Subtask: Write a script to convert the original text and the summary into a HuggingFace Dataset format required by Ragas.

### Phase 5: Batch Execution
- [ ] **Task 5.1: Run and Report**
  - Subtask: In `main.py`, run the pipeline on the 5 articles.
  - Subtask: Output a final `report.csv` containing the original title, summary, toxicity score, fact-check status, and Ragas metrics.