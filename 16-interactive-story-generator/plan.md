# Project 16: Interactive Story Generator

**Goal:** Implement a generative agent that builds narratives collaboratively with users, showcasing branching workflows and memory.

## Overview
- **Pain Points:** Maintaining consistency in character traits and plot lines over long AI generation sessions.
- **Value & ROI:** Demonstrates advanced state management and "Entity Memory" within an LLM chain.
- **Tech Stack:** Python, LangChain (Entity Memory), Streamlit, OpenAI.

---

## Implementation Plan
> **Note to Agent:** Execute these tasks sequentially. Each subtask is designed to take < 5 minutes.

### Phase 1: Setup & UI Scaffolding
- [ ] **Task 1.1: Project Initialization**
  - Subtask: Create `requirements.txt` (`langchain`, `streamlit`, `openai`).
  - Subtask: Scaffold `memory.py`, `agent.py`, `app.py`.
- [ ] **Task 1.2: Streamlit Skeleton**
  - Subtask: In `app.py`, set up a basic chat interface using `st.chat_message` and `st.chat_input`.

### Phase 2: Entity Memory Module
- [ ] **Task 2.1: Character State Tracker**
  - Subtask: In `memory.py`, implement an LLM-backed dictionary to extract and store character traits from user prompts (e.g., {"Hero": "brave, carries a sword"}).

### Phase 3: Story Agent
- [ ] **Task 3.1: Narrative Prompt**
  - Subtask: In `agent.py`, write a prompt that accepts the user's choice, the current story context, and the extracted entity memory to generate the next paragraph.

### Phase 4: Integration
- [ ] **Task 4.1: Wire Agent to UI**
  - Subtask: In `app.py`, hook the user input to the agent and display the updated story and current character stats in a sidebar.

### Phase 5: Verification
- [ ] **Task 5.1: Test Consistency**
  - Subtask: Run `streamlit run app.py`.
  - Subtask: Interact for 3 turns, changing a character's trait. Verify the sidebar memory updates correctly.