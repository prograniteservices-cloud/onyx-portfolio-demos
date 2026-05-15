# Project 03: Customer Support Chatbot with RAG

**Goal:** Create a chatbot agent that handles inquiries by retrieving knowledge from a vector database of support documents, using query optimization and LLM-as-a-judge for assessment.

## Overview
- **Pain Points:** Support teams spend too much time answering repetitive questions. Generic chatbots give unhelpful or wrong answers.
- **Value & ROI:** Deflects up to 60% of tier-1 support tickets, improving response time and customer satisfaction.
- **Tech Stack:** TypeScript/Node.js, Next.js (for simple UI), LangChain.js, MemoryVectorStore (local), Gemini API.

---

## Current Status & Blockers
- **Status:** 100% Complete
- **Completed:** Next.js App Initialization, Mock Support Docs, Vector DB Ingestion Script, Query Optimization, QA Chain, LLM-as-a-Judge Evaluation, Next.js API Route, Chat Interface, Unit Tests. Successfully swapped Pinecone/OpenAI for a local JSON-based Cosine Similarity Vector Store and Gemini API.
- **Blockers:** None
- **Next Action:** Explore further enhancements or move to the next project.

---

## Implementation Plan
> **Note to Agent:** Execute these tasks sequentially. Each subtask is designed to take < 5 minutes.

### Phase 1: Setup & Knowledge Base
- [x] **Task 1.1: Next.js App Initialization**
  - Subtask: Run `npx create-next-app@latest . --typescript --eslint --tailwind --no-app --src-dir --yes` to scaffold the UI.
  - Subtask: Install `langchain`, `@langchain/google-genai`, `dotenv`.
- [x] **Task 1.2: Mock Support Docs**
  - Subtask: Create a `docs/` folder with 3 markdown files covering FAQ, Refund Policy, and Shipping Info.

### Phase 2: RAG Backend
- [x] **Task 2.1: Vector DB Ingestion Script**
  - Subtask: Create `scripts/ingest.ts`. Write code to read `docs/`, split text, generate embeddings, and upsert to a local MemoryVectorStore.
  - Subtask: Add an npm script `"ingest": "ts-node scripts/ingest.ts"` to `package.json`.
- [x] **Task 2.2: Query Optimization**
  - Subtask: Create `src/lib/retriever.ts`. Write an LLM chain that takes a user query and rewrites it for better semantic search retrieval.

### Phase 3: Chatbot Agent
- [x] **Task 3.1: QA Chain**
  - Subtask: In `src/lib/agent.ts`, build the main QA chain. Prompt: "Answer the question strictly using the provided context."
  - Subtask: Hook up the optimized query to the retriever, then pass context to the QA chain.
- [x] **Task 3.2: LLM-as-a-Judge Evaluation**
  - Subtask: In `src/lib/evaluator.ts`, write a function that takes the User Query, Retrieved Context, and Bot Answer, returning a score (1-5) on Groundedness.

### Phase 4: API & UI
- [x] **Task 4.1: Next.js API Route**
  - Subtask: Create `src/pages/api/chat.ts` to handle POST requests, invoking `agent.ts`.
  - Subtask: Ensure it returns the answer and the evaluation score.
- [x] **Task 4.2: Chat Interface**
  - Subtask: In `src/pages/index.tsx`, build a simple chat UI (input box, message history).
  - Subtask: Wire the UI to fetch from `/api/chat` and display the bot's response and confidence score.

### Phase 5: Testing
- [x] **Task 5.1: Unit Tests**
  - Subtask: Write a test simulating a query about "refunds" to ensure the retriever fetches the refund policy document.