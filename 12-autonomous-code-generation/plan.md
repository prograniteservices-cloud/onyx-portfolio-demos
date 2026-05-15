# Project 12: Autonomous Code Generation Workflow

**Goal:** Develop an agent that generates and refines code snippets from descriptions, demonstrating tool integration (e.g., execution environments) and iterative refinement.

## Overview
- **Pain Points:** Developers spend excessive time writing boilerplate or debugging initial drafts of algorithms.
- **Value & ROI:** Acts as an autonomous pair programmer that not only writes code but tests and fixes its own syntax errors.
- **Tech Stack:** Python, LangGraph, Python `subprocess` module, OpenAI API.

---

## Implementation Plan
> **Note to Agent:** Execute these tasks sequentially. Each subtask is designed to take < 5 minutes.

### Phase 1: Setup & Execution Tool
- [ ] **Task 1.1: Environment**
  - Subtask: Create `requirements.txt` (`langgraph`, `langchain`, `openai`).
  - Subtask: Scaffold `tool.py`, `agent.py`, `main.py`.
- [ ] **Task 1.2: Code Execution Tool**
  - Subtask: In `tool.py`, write a function `execute_python(code)` that writes code to a temporary file and runs it via `subprocess.run`, capturing stdout and stderr.
  - Subtask: Write a test verifying that `execute_python("print('hello')")` returns "hello".

### Phase 2: Agent Nodes
- [ ] **Task 2.1: Coder Node**
  - Subtask: In `agent.py`, define a prompt for the Coder agent to output strictly executable Python code.
- [ ] **Task 2.2: Review/Execution Node**
  - Subtask: Create a node that takes the generated code, runs it via `execute_python`, and returns the exact stdout/stderr.

### Phase 3: Iterative Graph (LangGraph)
- [ ] **Task 3.1: Graph Routing**
  - Subtask: In `main.py`, define the state `TypedDict` (problem_description, current_code, execution_result, attempts).
  - Subtask: Add the Coder and Executor nodes.
  - Subtask: Define a conditional edge: if `execution_result` contains an error, route back to the Coder with the error trace. If successful, end.

### Phase 4: Safety & Limits
- [ ] **Task 4.1: Attempt Limiter**
  - Subtask: Ensure the state tracks the number of `attempts`. If attempts > 3, force the graph to end to prevent infinite loops.

### Phase 5: Verification
- [ ] **Task 5.1: End-to-End Run**
  - Subtask: Run `main.py` with the prompt: "Write a script that raises a ZeroDivisionError, catch it, and print 'Caught'."
  - Subtask: Verify the agent successfully writes, tests, and outputs the working code.