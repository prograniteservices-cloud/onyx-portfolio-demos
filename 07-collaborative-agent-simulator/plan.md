# Project 07: Collaborative Agent Team Simulator

**Goal:** Develop a multi-agent setup simulating team collaboration for problem-solving (e.g., code review), highlighting consensual delegation and failure mode mitigations.

## Overview
- **Pain Points:** Complex coding tasks require multiple perspectives (e.g., writer, reviewer, tester) which is hard to orchestrate reliably with a single agent.
- **Value & ROI:** Demonstrates advanced orchestration, reducing code bugs by mimicking a real software engineering team workflow.
- **Tech Stack:** Python, AutoGen, Gemini API (AI Studio & Vertex AI).

---

## Implementation Plan
> **Note to Agent:** Execute these tasks sequentially. Each subtask is designed to take < 5 minutes.

### Phase 1: Setup
- [x] **Task 1.1: Project Initialization**
  - Subtask: Create `requirements.txt` (`pyautogen`, `google-generative-ai`, `python-dotenv`).
  - Subtask: Scaffold `agents.py`, `workflow.py`, `main.py`.

### Phase 2: Agent Role Definitions
- [x] **Task 2.1: Define the Coder Agent**
  - Subtask: In `agents.py`, create an AssistantAgent named "Coder". Prompt it to write Python code based on requirements.
- [x] **Task 2.2: Define the Reviewer Agent**
  - Subtask: In `agents.py`, create an AssistantAgent named "Reviewer". Prompt it to critique code, focusing on security and edge cases.
- [x] **Task 2.3: Define the Executor Agent**
  - Subtask: In `agents.py`, create a UserProxyAgent named "Executor". Configure it to execute Python code in a safe local environment (or mock execution) and return the output.

### Phase 3: Workflow Orchestration
- [x] **Task 3.1: Group Chat Setup**
  - Subtask: In `workflow.py`, define an AutoGen GroupChat consisting of the Coder, Reviewer, and Executor.
  - Subtask: Define the GroupChatManager to orchestrate the speaker selection.

### Phase 4: Mock Execution Environment
- [x] **Task 4.1: Safe Execution Context**
  - Subtask: Ensure the Executor agent's `code_execution_config` uses a temporary local directory to run the generated scripts.

### Phase 5: Simulation Execution
- [x] **Task 5.1: Run the Simulation**
  - Subtask: In `main.py`, initiate the chat with a prompt: "Write a Python script to calculate the Fibonacci sequence, then review it, fix any issues, and execute it to print the first 10 numbers."
  - Subtask: Save the chat transcript to `output/transcript.txt` to verify the multi-agent consensus loop.