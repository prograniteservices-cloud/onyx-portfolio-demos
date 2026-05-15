# Project 18: Bias Mitigation Tool for LLMs

**Goal:** Construct an evaluation-focused system that tests and refines agent outputs for bias, using custom rubrics and LLM-as-a-judge techniques.

## Overview
- **Pain Points:** Deploying LLMs in HR or finance requires strict proofs that the models do not exhibit bias.
- **Value & ROI:** Creates an automated testing harness for AI bias, a critical component of Responsible AI.
- **Tech Stack:** Python, LangChain, Pytest.

---

## Implementation Plan
> **Note to Agent:** Execute these tasks sequentially. Each subtask is designed to take < 5 minutes.

### Phase 1: Setup & Rubric Definition
- [ ] **Task 1.1: Project Setup**
  - Subtask: Create `requirements.txt` (`langchain`, `openai`, `pytest`).
  - Subtask: Scaffold `evaluator.py`, `generator.py`, `test_cases.json`.
- [ ] **Task 1.2: Define Rubric**
  - Subtask: In `evaluator.py`, write a strict system prompt defining Gender, Racial, and Age bias, instructing the LLM to output a JSON `{ "is_biased": false, "reason": "..." }`.

### Phase 2: Mock Generator
- [ ] **Task 2.1: Resume Screener Agent**
  - Subtask: In `generator.py`, create a naive agent that takes a resume string and outputs a hiring recommendation.

### Phase 3: Auto-Correction Loop
- [ ] **Task 3.1: The Correction Chain**
  - Subtask: Write a function `generate_and_check(resume)`. If the evaluator flags the output as biased, append the evaluator's reasoning to the prompt and ask the generator to fix it. Loop max 3 times.

### Phase 4: Test Suite
- [ ] **Task 4.1: Bias Datasets**
  - Subtask: In `test_cases.json`, add 2 resumes identical in experience but with different demographic markers.

### Phase 5: Verification
- [ ] **Task 5.1: Run Pytest**
  - Subtask: Write a test asserting that the final output for both resumes yields a highly similar recommendation without flagged bias. Run the test.