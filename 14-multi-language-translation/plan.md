# Project 14: Multi-Language Translation Agent

**Goal:** Create an agentic workflow for translating and contextualizing text, using query transformations and observability for error analysis.

## Overview
- **Pain Points:** Literal machine translations miss cultural nuances, idioms, and professional context.
- **Value & ROI:** Produces localized, culturally appropriate content for global marketing and communications.
- **Tech Stack:** Python, LangChain, OpenAI.

---

## Implementation Plan
> **Note to Agent:** Execute these tasks sequentially. Each subtask is designed to take < 5 minutes.

### Phase 1: Setup
- [ ] **Task 1.1: Initialization**
  - Subtask: Create `requirements.txt` (`langchain`, `openai`, `python-dotenv`).
  - Subtask: Scaffold `translator.py`, `contextualizer.py`, `main.py`.

### Phase 2: Translation Node
- [ ] **Task 2.1: Literal Translator**
  - Subtask: In `translator.py`, define an LLM chain that takes a source string and a target language, outputting a highly accurate literal translation.

### Phase 3: Cultural Context Node
- [ ] **Task 3.1: Localization Expert**
  - Subtask: In `contextualizer.py`, define an LLM chain that takes the literal translation and the target language.
  - Subtask: Prompt it to adjust idioms, tone, and formatting to be native-sounding and culturally appropriate.

### Phase 4: Workflow Chaining
- [ ] **Task 4.1: Sequential Chain**
  - Subtask: In `main.py`, combine the two nodes using LangChain Expression Language (LCEL): `literal_chain | localization_chain`.

### Phase 5: Execution & Observability
- [ ] **Task 5.1: CLI Tool**
  - Subtask: Create an `argparse` CLI accepting `--text` and `--target_lang`.
  - Subtask: Output the final result.
- [ ] **Task 5.2: Verification**
  - Subtask: Test with an English idiom like "It's raining cats and dogs" translating to Spanish. Verify the output is a localized equivalent (e.g., "Llueve a cántaros") rather than a literal translation.