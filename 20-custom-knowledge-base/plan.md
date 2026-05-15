# Project 20: Custom Knowledge Base Builder

**Goal:** Create a full-stack application where users build and query personalized knowledge bases, demonstrating end-to-end architecture.

## Overview
- **Pain Points:** Teams need a simple GUI to upload specific documents and chat with them without writing code.
- **Value & ROI:** Acts as a complete SaaS prototype (like a mini Custom GPT).
- **Tech Stack:** TypeScript, Next.js, Tailwind, LangChain.js, Supabase (pgvector).

---

## Implementation Plan
> **Note to Agent:** Execute these tasks sequentially. Each subtask is designed to take < 5 minutes.

### Phase 1: Next.js & Supabase Setup
- [ ] **Task 1.1: Initialization**
  - Subtask: Run `npx create-next-app@latest .`
  - Subtask: Install `@supabase/supabase-js`, `langchain`, `pdf-parse`.
- [ ] **Task 1.2: DB Schema**
  - Subtask: Create a `schema.sql` file defining a `documents` table with vector embeddings.

### Phase 2: Upload & Embedding API
- [ ] **Task 2.1: Ingestion Endpoint**
  - Subtask: In `app/api/upload/route.ts`, write an endpoint to accept a text file, chunk it, call OpenAI embeddings, and insert into Supabase.

### Phase 3: Chat API
- [ ] **Task 3.1: Retrieval QA Endpoint**
  - Subtask: In `app/api/chat/route.ts`, write an endpoint that takes a user query, performs vector search in Supabase, and uses an LLM to answer.

### Phase 4: Frontend UI
- [ ] **Task 4.1: Upload Component**
  - Subtask: In `app/page.tsx`, create a simple file upload input and submit button that calls `/api/upload`.
- [ ] **Task 4.2: Chat Interface**
  - Subtask: Below the uploader, build a chat window mapped to `/api/chat`.

### Phase 5: End-to-End Verification
- [ ] **Task 5.1: Build & Run**
  - Subtask: Run `npm run build` to verify there are no type errors.
  - Subtask: (Optional) Run `npm run dev` and manually test the UI with a mock text file.