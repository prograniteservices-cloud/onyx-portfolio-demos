# Project 08: Personalized Learning Tutor Agent

**Goal:** Build an educational agent that adapts content via user history, using entity-based memory and re-ranking in RAG for tailored explanations.

## Overview
- **Pain Points:** Generic educational content doesn't account for a student's prior knowledge, leading to either boredom or confusion.
- **Value & ROI:** Increases learning retention by adapting language complexity and leveraging past interactions, showcasing advanced memory usage.
- **Tech Stack:** TypeScript/Node.js, LangChain.js, Supabase (Postgres & pgvector).

---

## Implementation Plan
> **Note to Agent:** Execute these tasks sequentially. Each subtask is designed to take < 5 minutes.

### Phase 1: Environment & Database Setup
- [ ] **Task 1.1: Project Setup**
  - Subtask: Initialize a Node.js project. Add `package.json` with `@supabase/supabase-js`, `langchain`, `dotenv`.
  - Subtask: Create a mock SQL schema `schema.sql` defining a `students` table (with an `understanding_level` column) and a `chat_history` table.

### Phase 2: RAG Pipeline Configuration
- [ ] **Task 2.1: Educational Content Ingestion**
  - Subtask: Create `content/` with a few markdown files on a subject (e.g., "Photosynthesis").
  - Subtask: Write a script `ingest.js` to mock embedding these documents into Supabase pgvector.

### Phase 3: Entity-Based Memory
- [ ] **Task 3.1: Profile Fetcher**
  - Subtask: In `src/memory.js`, write a function to fetch the student's profile (e.g., "Beginner", "Advanced") from the database.
- [ ] **Task 3.2: Re-ranking Logic**
  - Subtask: In `src/retriever.js`, write a mock re-ranking function that boosts simpler documents if the student is a "Beginner".

### Phase 4: Tutor Agent Chain
- [ ] **Task 4.1: Adaptive Prompting**
  - Subtask: In `src/agent.js`, define a prompt template that explicitly injects the student's `understanding_level` and recent chat history to format the tone of the explanation.
  - Subtask: Wire the retriever and the prompt into a LangChain retrieval QA chain.

### Phase 5: CLI Interface
- [ ] **Task 5.1: Interactive Loop**
  - Subtask: In `src/index.js`, write a readline interface prompting the user for questions.
  - Subtask: Hardcode a mock `student_id` and demonstrate how the agent responds differently when the DB says the student is a 5-year-old vs a college student.