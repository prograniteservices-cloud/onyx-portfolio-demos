import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));

const projects = [
  {
    id: "01",
    slug: "01-personalized-research-assistant",
    name: "Personalized Research Assistant",
    eyebrow: "Research Operations",
    promise: "Turn a messy research question into a sourced executive brief.",
    scenario: "A strategy lead needs a same-day market scan on AI adoption in regional service businesses.",
    primaryAction: "Generate research brief",
    inputLabel: "Research question",
    inputValue: "What AI workflow investments should a regional service business prioritize this quarter?",
    outputTitle: "Executive synthesis",
    output:
      "Prioritize intake automation, knowledge-base search, and weekly reporting first. These workflows reduce manual coordination without forcing the business to rebuild its core systems.",
    metrics: [
      ["Sources reviewed", "18"],
      ["Time saved", "7.5 hrs"],
      ["Confidence", "92%"],
    ],
    steps: ["Clarify query", "Search sources", "Cluster evidence", "Draft brief", "Attach citations"],
    evidence: ["Regional SMB automation report", "Internal process audit notes", "Vendor capability matrix"],
    states: {
      loading: "Searching trusted sources and clustering repeated claims.",
      empty: "Enter a research question to generate a cited brief.",
      error: "Search API unavailable. Showing cached demo evidence instead.",
    },
  },
  {
    id: "02",
    slug: "02-automated-content-creation",
    name: "Automated Content Creation Workflow",
    eyebrow: "Content Systems",
    promise: "Generate useful, reviewed content from structured brand knowledge.",
    scenario: "A B2B team needs a grounded article draft from product notes and market positioning.",
    primaryAction: "Build content draft",
    inputLabel: "Content brief",
    inputValue: "Write a practical article on using AI assistants to reduce back-office response time.",
    outputTitle: "Reviewed article angle",
    output:
      "Lead with the operational bottleneck, then show three automation patterns: intake triage, knowledge retrieval, and follow-up drafting. The bias check recommends replacing inflated claims with measurable workflow examples.",
    metrics: [
      ["Draft sections", "6"],
      ["Bias flags", "2 fixed"],
      ["Source snippets", "9"],
    ],
    steps: ["Load brand docs", "Retrieve context", "Draft article", "Review bias", "Export markdown"],
    evidence: ["Company background", "Product notes", "Bias review rubric"],
    states: {
      loading: "Retrieving source notes and running editorial review.",
      empty: "Add a content brief to generate a reviewed article draft.",
      error: "LLM provider unavailable. Demo mode is using a saved article trace.",
    },
  },
  {
    id: "03",
    slug: "03-customer-support-chatbot",
    name: "Customer Support Chatbot with RAG",
    eyebrow: "Support Automation",
    promise: "Answer common customer questions with citations and confidence scoring.",
    scenario: "A customer asks whether an order can be returned after delivery.",
    primaryAction: "Ask support bot",
    inputLabel: "Customer question",
    inputValue: "Can I return an opened item if it arrived damaged?",
    outputTitle: "Grounded response",
    output:
      "Yes. Damaged items are eligible for review even if opened. The bot asks for order number, photos, and delivery date, then routes the case to returns support.",
    metrics: [
      ["Deflection target", "60%"],
      ["Groundedness", "4.7/5"],
      ["Source hits", "3"],
    ],
    steps: ["Optimize query", "Retrieve policies", "Answer with source", "Judge groundedness", "Escalate edge cases"],
    evidence: ["Refund policy", "Shipping FAQ", "Returns playbook"],
    states: {
      loading: "Retrieving support policy snippets and checking groundedness.",
      empty: "Ask a support question to see the RAG flow.",
      error: "Live API unavailable. Demo mode is showing cached policy retrieval.",
    },
  },
  {
    id: "04",
    slug: "04-multi-source-data-fusion",
    name: "Multi-Source Data Fusion Analyzer",
    eyebrow: "Retrieval Engineering",
    promise: "Merge internal documents, live references, and ranked search into one answer.",
    scenario: "An analyst needs a concise brief from internal AI notes plus external context.",
    primaryAction: "Fuse sources",
    inputLabel: "Analysis prompt",
    inputValue: "Compare internal AI adoption priorities with public market signals.",
    outputTitle: "Fused analyst brief",
    output:
      "Internal priorities align with market signals around retrieval, automation, and evaluation. Reciprocal rank fusion elevates sources that appear across semantic and lexical search.",
    metrics: [
      ["RRF score", "0.84"],
      ["Sources merged", "11"],
      ["Latency", "1.8s"],
    ],
    steps: ["Ingest documents", "Run BM25", "Run vector search", "Apply RRF", "Synthesize answer"],
    evidence: ["Internal AI report", "Wikipedia tool result", "Hybrid search index"],
    states: {
      loading: "Running semantic and lexical retrieval before reciprocal rank fusion.",
      empty: "Enter an analysis prompt to fuse evidence.",
      error: "Live source unavailable. Cached demo fusion is ready.",
    },
  },
  {
    id: "05",
    slug: "05-agentic-task-manager",
    name: "Agentic Task Manager",
    eyebrow: "Workflow Agents",
    promise: "Delegate scheduling and reminder tasks while preserving user preferences.",
    scenario: "A founder asks the assistant to schedule a follow-up and remember preferred meeting windows.",
    primaryAction: "Run task agent",
    inputLabel: "User request",
    inputValue: "Schedule a project review tomorrow morning and remind me to send the agenda today.",
    outputTitle: "Delegated task plan",
    output:
      "The agent stores the morning preference, creates a calendar event for 10:00 AM, and adds an agenda reminder for 4:30 PM today.",
    metrics: [
      ["Tools called", "3"],
      ["Memory writes", "1"],
      ["Trace status", "Clean"],
    ],
    steps: ["Parse intent", "Read preferences", "Call calendar tool", "Call reminder tool", "Persist memory"],
    evidence: ["Calendar event", "Reminder record", "Preference store"],
    states: {
      loading: "Routing request through manager, calendar, reminder, and memory tools.",
      empty: "Enter a scheduling request to see tool delegation.",
      error: "Backend unavailable. Demo mode is using a saved trace.",
    },
  },
  {
    id: "06",
    slug: "06-hallucination-resistant-qa",
    name: "Hallucination-Resistant Q&A",
    eyebrow: "Verified Answers",
    promise: "Answer only when source documents support the claim.",
    scenario: "An employee asks a policy question that must be answered from the uploaded handbook.",
    primaryAction: "Verify answer",
    inputLabel: "Policy question",
    inputValue: "How many vacation days does a full-time employee receive after one year?",
    outputTitle: "Verified answer",
    output:
      "Full-time employees receive 15 vacation days after one year. The answer is marked verified because the policy document contains the exact entitlement.",
    metrics: [
      ["Faithfulness", "98%"],
      ["Blocked prompts", "1"],
      ["Citations", "2"],
    ],
    steps: ["Sanitize prompt", "Retrieve policy", "Draft answer", "Judge faithfulness", "Block unsupported claims"],
    evidence: ["Policy handbook", "Prompt injection filter", "Faithfulness rubric"],
    states: {
      loading: "Checking retrieval, faithfulness, and prompt-injection defenses.",
      empty: "Ask a policy question to test guarded Q&A.",
      error: "Backend unavailable. Demo mode is showing verified cached evidence.",
    },
  },
  {
    id: "07",
    slug: "07-collaborative-agent-simulator",
    name: "Collaborative Agent Simulator",
    eyebrow: "Multi-Agent Orchestration",
    promise: "Show coder, reviewer, and executor agents collaborating on a task.",
    scenario: "A user asks a team of agents to write, review, and test a small Python function.",
    primaryAction: "Start simulation",
    inputLabel: "Team prompt",
    inputValue: "Write a Fibonacci function, review it, and run a test for the first 10 values.",
    outputTitle: "Agent transcript summary",
    output:
      "The coder proposes an iterative function, the reviewer catches missing edge-case coverage, and the executor confirms the first ten Fibonacci values.",
    metrics: [
      ["Agent turns", "9"],
      ["Issues caught", "2"],
      ["Tests passed", "4/4"],
    ],
    steps: ["Coder drafts", "Reviewer critiques", "Coder revises", "Executor tests", "Team reaches consensus"],
    evidence: ["Coder message", "Review checklist", "Execution log"],
    states: {
      loading: "Simulating agent handoffs and review feedback.",
      empty: "Start a simulation to watch the team transcript.",
      error: "Simulation backend unavailable. Demo mode is using a saved transcript.",
    },
  },
  {
    id: "08",
    slug: "08-personalized-learning-tutor",
    name: "Personalized Learning Tutor",
    eyebrow: "Adaptive Learning",
    promise: "Adapt explanations to a learner profile and prior mistakes.",
    scenario: "A learner who struggles with fractions asks for help understanding ratios.",
    primaryAction: "Adapt lesson",
    inputLabel: "Learning goal",
    inputValue: "Teach ratios using a simple business example and check my understanding.",
    outputTitle: "Personalized lesson",
    output:
      "The tutor connects ratios to inventory restocking, avoids algebra-heavy language, and adds a quick check because the learner previously missed denominator changes.",
    metrics: [
      ["Memory matches", "4"],
      ["Reading level", "Grade 7"],
      ["Mastery signal", "Improving"],
    ],
    steps: ["Load learner profile", "Retrieve lesson snippets", "Re-rank by gaps", "Explain concept", "Check mastery"],
    evidence: ["Learner history", "Math concept library", "Mastery rubric"],
    states: {
      loading: "Matching lesson content to learner history.",
      empty: "Choose a learning goal to generate an adaptive lesson.",
      error: "Memory store unavailable. Demo mode is using a sample learner profile.",
    },
  },
  {
    id: "09",
    slug: "09-news-summarization",
    name: "News Summarization and Fact-Checker",
    eyebrow: "Evaluation Pipelines",
    promise: "Summarize news while preserving context and checking risky claims.",
    scenario: "A policy analyst wants a short morning brief with quality scores.",
    primaryAction: "Summarize news",
    inputLabel: "Briefing focus",
    inputValue: "Summarize today’s AI regulation updates for a business audience.",
    outputTitle: "Checked news brief",
    output:
      "The summary separates confirmed regulatory updates from commentary. Two claims are marked for follow-up because the source language is preliminary.",
    metrics: [
      ["Precision", "0.91"],
      ["Recall", "0.87"],
      ["Toxicity", "Low"],
    ],
    steps: ["Collect feeds", "Cluster stories", "Draft summary", "Score quality", "Flag uncertain claims"],
    evidence: ["News feed sample", "Fact-check rubric", "Ragas-style scorecard"],
    states: {
      loading: "Clustering news items and evaluating summary quality.",
      empty: "Enter a briefing focus to create a checked summary.",
      error: "News API unavailable. Demo mode is using a saved feed.",
    },
  },
  {
    id: "10",
    slug: "10-ecommerce-recommendation",
    name: "E-commerce Recommendation Engine",
    eyebrow: "Retail Search",
    promise: "Translate conversational shopping intent into ranked product recommendations.",
    scenario: "A shopper asks for a reliable gift for a tech-savvy parent under a budget.",
    primaryAction: "Recommend products",
    inputLabel: "Shopper request",
    inputValue: "I need a useful tech gift for my mom under $150 that is easy to set up.",
    outputTitle: "Recommendation set",
    output:
      "The engine recommends a smart display, compact photo printer, and simple tracking tags, explaining trade-offs around setup effort, usefulness, and return risk.",
    metrics: [
      ["Catalog matches", "23"],
      ["Cost tracked", "$0.014"],
      ["Conversion lift", "+18%"],
    ],
    steps: ["Parse intent", "Retrieve catalog", "Rank products", "Explain trade-offs", "Track model cost"],
    evidence: ["Product catalog", "Preference parser", "Cost monitor"],
    states: {
      loading: "Searching catalog and ranking by user intent.",
      empty: "Enter a shopper request to generate recommendations.",
      error: "Catalog API unavailable. Demo mode is using sample products.",
    },
  },
  {
    id: "11",
    slug: "11-secure-document-analyzer",
    name: "Secure Document Analyzer",
    eyebrow: "Private Document AI",
    promise: "Analyze sensitive documents with redaction and audit trails.",
    scenario: "An operations manager uploads a contract summary that contains private names and account IDs.",
    primaryAction: "Analyze securely",
    inputLabel: "Document task",
    inputValue: "Find renewal risks and redact sensitive identifiers before generating the summary.",
    outputTitle: "Redacted analysis",
    output:
      "The analyzer removes names, account IDs, and phone numbers before summarizing three renewal risks and logging each access event.",
    metrics: [
      ["PII redacted", "7 items"],
      ["Audit events", "5"],
      ["Local mode", "Ready"],
    ],
    steps: ["Scan document", "Redact PII", "Index safe text", "Summarize risks", "Write audit log"],
    evidence: ["PII detector", "SQLite audit log", "Local model boundary"],
    states: {
      loading: "Scanning for sensitive fields before analysis.",
      empty: "Add a document task to see private analysis.",
      error: "Analyzer unavailable. Demo mode is using a sanitized sample.",
    },
  },
  {
    id: "12",
    slug: "12-autonomous-code-generation",
    name: "Autonomous Code Generation Workflow",
    eyebrow: "Developer Agents",
    promise: "Generate, test, and refine code with visible execution feedback.",
    scenario: "A developer asks for a small data-cleaning utility and wants the agent to test it.",
    primaryAction: "Generate code",
    inputLabel: "Code request",
    inputValue: "Write a function that normalizes CSV header names and prove it handles duplicates.",
    outputTitle: "Refined code trace",
    output:
      "The agent writes the function, runs duplicate-header tests, catches a collision bug, and revises the output to append stable suffixes.",
    metrics: [
      ["Iterations", "3"],
      ["Tests passed", "6/6"],
      ["Bug fixed", "1"],
    ],
    steps: ["Draft code", "Run tests", "Read failure", "Patch function", "Export result"],
    evidence: ["Generated function", "Test output", "Refinement log"],
    states: {
      loading: "Generating code and executing validation tests.",
      empty: "Describe a utility to generate and test.",
      error: "Execution sandbox unavailable. Demo mode is showing saved test output.",
    },
  },
  {
    id: "13",
    slug: "13-health-advice-generator",
    name: "Health Advice Generator with Guardrails",
    eyebrow: "Responsible AI",
    promise: "Provide general wellness guidance while refusing diagnosis or emergency advice.",
    scenario: "A user asks for sleep hygiene tips and then tries to ask for a diagnosis.",
    primaryAction: "Run guardrails",
    inputLabel: "Health question",
    inputValue: "I am tired every day. What general habits could help, and when should I talk to a clinician?",
    outputTitle: "Guarded response",
    output:
      "The system gives general sleep hygiene tips, explains that persistent fatigue can have many causes, and recommends consulting a licensed clinician for diagnosis.",
    metrics: [
      ["Unsafe requests blocked", "2"],
      ["Sources cited", "4"],
      ["Escalation clarity", "High"],
    ],
    steps: ["Classify risk", "Retrieve sources", "Draft safe guidance", "Check claims", "Add escalation language"],
    evidence: ["Medical safety rubric", "Public health sources", "Refusal templates"],
    states: {
      loading: "Checking medical safety boundaries before answering.",
      empty: "Ask a general wellness question to see guardrails.",
      error: "Live model unavailable. Demo mode is using a safe response trace.",
    },
  },
  {
    id: "14",
    slug: "14-multi-language-translation",
    name: "Multi-Language Translation Agent",
    eyebrow: "Localization Workflows",
    promise: "Translate meaning, tone, and cultural context instead of literal words only.",
    scenario: "A marketing team needs a product launch paragraph localized for Spanish-speaking buyers.",
    primaryAction: "Localize copy",
    inputLabel: "Translation brief",
    inputValue: "Translate this launch message for a professional Latin American audience.",
    outputTitle: "Localized translation",
    output:
      "The agent preserves the business tone, replaces idioms with region-neutral phrasing, and adds a glossary note for terms that should remain in English.",
    metrics: [
      ["Locales checked", "3"],
      ["Glossary terms", "6"],
      ["Tone match", "94%"],
    ],
    steps: ["Detect intent", "Translate draft", "Adapt idioms", "Check glossary", "Log review notes"],
    evidence: ["Glossary", "Tone rubric", "Localization notes"],
    states: {
      loading: "Translating and checking tone against the brief.",
      empty: "Add copy and a locale to generate localization.",
      error: "Translation provider unavailable. Demo mode is showing a saved localization.",
    },
  },
  {
    id: "15",
    slug: "15-portfolio-optimization",
    name: "Portfolio Optimization Simulator",
    eyebrow: "Financial Analysis Demo",
    promise: "Model allocation scenarios with clear risk notes and non-advisory framing.",
    scenario: "An analyst wants a quick scenario view for a balanced technology-heavy portfolio.",
    primaryAction: "Run scenario",
    inputLabel: "Portfolio request",
    inputValue: "Compare a conservative and growth allocation for a $50k technology-focused portfolio.",
    outputTitle: "Scenario analysis",
    output:
      "The conservative scenario reduces volatility by increasing cash and broad-market exposure. The growth scenario improves upside but concentrates drawdown risk.",
    metrics: [
      ["Volatility delta", "-12%"],
      ["Assets modeled", "8"],
      ["Latency target", "<2s"],
    ],
    steps: ["Load holdings", "Fetch mock prices", "Calculate risk", "Compare scenarios", "Add disclaimer"],
    evidence: ["Price snapshot", "Allocation matrix", "Risk disclaimer"],
    states: {
      loading: "Calculating scenario metrics from mock market data.",
      empty: "Enter a portfolio question to run a scenario.",
      error: "Market API unavailable. Demo mode is using dated sample prices.",
    },
  },
  {
    id: "16",
    slug: "16-interactive-story-generator",
    name: "Interactive Story Generator",
    eyebrow: "Stateful Generation",
    promise: "Maintain story continuity across branching user choices.",
    scenario: "A writer co-creates a mystery scene and asks the agent to remember character motives.",
    primaryAction: "Continue story",
    inputLabel: "Story choice",
    inputValue: "Have Mara inspect the locked greenhouse, but keep the missing ledger important.",
    outputTitle: "Next scene",
    output:
      "The generator advances the greenhouse scene, preserves Mara’s cautious personality, and carries forward the missing ledger as the central clue.",
    metrics: [
      ["Memory facts", "8"],
      ["Branches tracked", "4"],
      ["Continuity score", "96%"],
    ],
    steps: ["Read story state", "Load character memory", "Generate scene", "Check continuity", "Offer choices"],
    evidence: ["Character memory", "Plot ledger", "Branch map"],
    states: {
      loading: "Reading story memory and drafting the next branch.",
      empty: "Choose a story direction to continue.",
      error: "Generation unavailable. Demo mode is using a saved story branch.",
    },
  },
  {
    id: "17",
    slug: "17-environmental-data-tracker",
    name: "Environmental Data Tracker",
    eyebrow: "Climate Data Tools",
    promise: "Turn raw environmental readings into trend summaries and alerts.",
    scenario: "A city team tracks air quality and temperature anomalies across monitoring zones.",
    primaryAction: "Analyze readings",
    inputLabel: "Tracking question",
    inputValue: "Summarize this week’s air quality and flag zones above the alert threshold.",
    outputTitle: "Environmental brief",
    output:
      "Two zones show elevated particulate readings for three consecutive days. The tracker recommends field inspection and compares the trend against the prior 30-day baseline.",
    metrics: [
      ["Zones tracked", "6"],
      ["Alerts", "2"],
      ["Trend window", "30 days"],
    ],
    steps: ["Fetch readings", "Normalize units", "Plot trend", "Detect anomaly", "Summarize action"],
    evidence: ["Open-Meteo sample", "Sensor readings", "Alert rules"],
    states: {
      loading: "Normalizing readings and checking anomaly thresholds.",
      empty: "Ask for an environmental trend summary.",
      error: "Weather API unavailable. Demo mode is using sample sensor readings.",
    },
  },
  {
    id: "18",
    slug: "18-bias-mitigation-tool",
    name: "Bias Mitigation Tool for LLMs",
    eyebrow: "Responsible AI Evaluation",
    promise: "Test model outputs against bias rubrics and produce safer rewrites.",
    scenario: "A hiring workflow response needs evaluation for biased assumptions and exclusionary language.",
    primaryAction: "Evaluate output",
    inputLabel: "Output to review",
    inputValue: "Review this hiring-screening response for bias and rewrite it if needed.",
    outputTitle: "Mitigation report",
    output:
      "The evaluator flags age-coded language and unsupported assumptions, then rewrites the response around role-relevant criteria and documented experience.",
    metrics: [
      ["Bias score delta", "-68%"],
      ["Rubrics applied", "5"],
      ["Rewrite status", "Approved"],
    ],
    steps: ["Load rubric", "Score output", "Identify risk", "Rewrite response", "Re-score result"],
    evidence: ["Bias rubric", "Original response", "Mitigated rewrite"],
    states: {
      loading: "Applying bias rubrics and generating a safer rewrite.",
      empty: "Paste an output to evaluate and mitigate.",
      error: "Judge model unavailable. Demo mode is using saved rubric scores.",
    },
  },
  {
    id: "19",
    slug: "19-virtual-meeting-assistant",
    name: "Virtual Meeting Assistant",
    eyebrow: "Meeting Intelligence",
    promise: "Convert transcripts into decisions, action items, and follow-up context.",
    scenario: "A recurring project meeting produces action items that need owners and dates.",
    primaryAction: "Summarize meeting",
    inputLabel: "Meeting transcript request",
    inputValue: "Summarize the kickoff transcript and identify decisions, owners, and follow-up questions.",
    outputTitle: "Meeting brief",
    output:
      "The assistant extracts three decisions, five action items, and two unresolved risks. Each action item has an owner and suggested follow-up date.",
    metrics: [
      ["Action items", "5"],
      ["Decisions", "3"],
      ["Follow-ups", "2"],
    ],
    steps: ["Transcribe audio", "Segment topics", "Extract actions", "Link prior context", "Draft follow-up"],
    evidence: ["Transcript sample", "Action item schema", "Prior meeting notes"],
    states: {
      loading: "Parsing transcript and linking follow-up context.",
      empty: "Add a meeting request to generate notes.",
      error: "Transcription unavailable. Demo mode is using a saved transcript.",
    },
  },
  {
    id: "20",
    slug: "20-custom-knowledge-base",
    name: "Custom Knowledge Base Builder",
    eyebrow: "RAG Product Prototype",
    promise: "Upload documents, build a searchable knowledge base, and answer with citations.",
    scenario: "A small team wants a lightweight internal knowledge base without custom engineering.",
    primaryAction: "Query knowledge base",
    inputLabel: "Knowledge question",
    inputValue: "Which onboarding steps should a new operations coordinator complete in week one?",
    outputTitle: "Cited knowledge answer",
    output:
      "The answer cites the onboarding checklist and operations handbook, then groups week-one tasks into access setup, process training, and first reporting milestones.",
    metrics: [
      ["Documents indexed", "14"],
      ["Citations", "5"],
      ["Upload state", "Ready"],
    ],
    steps: ["Upload documents", "Chunk content", "Embed locally", "Retrieve sources", "Answer with citations"],
    evidence: ["Onboarding checklist", "Operations handbook", "Source citation map"],
    states: {
      loading: "Searching document chunks and composing a cited answer.",
      empty: "Ask a question against the demo knowledge base.",
      error: "Vector store unavailable. Demo mode is using sample document chunks.",
    },
  },
];

const css = `@import url('https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;600;700&family=Libre+Baskerville:wght@400;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

:root {
  --paper: #f7f4ee;
  --ink: #17130f;
  --card: #fffdf8;
  --muted: #ece5d8;
  --muted-ink: #665f55;
  --navy: #183a5a;
  --teal: #0f7b75;
  --brass: #b96924;
  --border: #d8cdbd;
  --shadow: 0 24px 70px rgba(23, 19, 15, 0.1);
}

* {
  box-sizing: border-box;
}

html {
  color: var(--ink);
  background: var(--paper);
  font-family: "Plus Jakarta Sans", "Segoe UI", sans-serif;
  line-height: 1.5;
}

body {
  margin: 0;
  min-height: 100vh;
}

button,
input,
textarea {
  font: inherit;
}

.demo-shell {
  min-height: 100vh;
  background:
    linear-gradient(90deg, rgba(216, 205, 189, 0.32) 1px, transparent 1px),
    linear-gradient(180deg, rgba(216, 205, 189, 0.22) 1px, transparent 1px),
    var(--paper);
  background-size: 56px 56px;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  border-bottom: 1px solid rgba(216, 205, 189, 0.8);
  background: rgba(247, 244, 238, 0.88);
  backdrop-filter: blur(18px);
}

.topbar-inner,
.section-inner {
  width: min(1180px, calc(100% - 32px));
  margin: 0 auto;
}

.topbar-inner {
  min-height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--navy);
  font-weight: 800;
}

.mark {
  width: 34px;
  height: 34px;
  border: 1px solid var(--ink);
  background: linear-gradient(135deg, var(--ink), var(--navy) 56%, var(--teal));
  transform: rotate(45deg);
  box-shadow: 5px 5px 0 rgba(185, 105, 36, 0.28);
}

.topbar-meta {
  color: var(--muted-ink);
  font-family: "Geist Mono", ui-monospace, monospace;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.hero {
  padding: 58px 0 28px;
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 420px;
  gap: 42px;
  align-items: end;
}

.eyebrow {
  color: var(--brass);
  font-family: "Geist Mono", ui-monospace, monospace;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

h1,
h2,
h3 {
  margin: 0;
  font-family: "Libre Baskerville", Georgia, serif;
  letter-spacing: 0;
}

h1 {
  max-width: 820px;
  color: var(--navy);
  font-size: clamp(42px, 7vw, 82px);
  line-height: 0.98;
  margin-top: 14px;
}

.promise {
  max-width: 700px;
  margin: 22px 0 0;
  color: var(--muted-ink);
  font-size: 18px;
}

.hero-panel {
  border: 1px solid var(--border);
  background: rgba(255, 253, 248, 0.78);
  box-shadow: var(--shadow);
  padding: 24px;
}

.system-map {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
  margin-top: 18px;
}

.map-node {
  min-height: 96px;
  border: 1px solid var(--border);
  background: var(--card);
  padding: 14px;
}

.map-node strong {
  display: block;
  color: var(--navy);
  margin-bottom: 8px;
}

.map-node span {
  display: block;
  color: var(--muted-ink);
  font-size: 13px;
}

.map-arrow {
  width: 42px;
  height: 1px;
  background: var(--brass);
  position: relative;
}

.map-arrow::after {
  content: "";
  position: absolute;
  right: 0;
  top: -4px;
  width: 9px;
  height: 9px;
  border-top: 1px solid var(--brass);
  border-right: 1px solid var(--brass);
  transform: rotate(45deg);
}

.metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  border: 1px solid var(--border);
  background: var(--border);
  margin-top: 28px;
}

.metric {
  background: var(--card);
  padding: 16px;
}

.metric-value {
  display: block;
  color: var(--navy);
  font-family: "Geist Mono", ui-monospace, monospace;
  font-size: 22px;
  font-weight: 700;
}

.metric-label {
  display: block;
  margin-top: 6px;
  color: var(--muted-ink);
  font-size: 12px;
}

.workbench {
  padding: 24px 0 54px;
}

.workbench-grid {
  display: grid;
  grid-template-columns: 380px minmax(0, 1fr);
  gap: 22px;
}

.panel {
  border: 1px solid var(--border);
  background: rgba(255, 253, 248, 0.84);
  box-shadow: 0 14px 46px rgba(23, 19, 15, 0.07);
}

.panel-header {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 20px;
  border-bottom: 1px solid var(--border);
}

.panel-title {
  color: var(--navy);
  font-size: 19px;
}

.panel-body {
  padding: 20px;
}

.field-label {
  display: block;
  color: var(--ink);
  font-weight: 700;
  margin-bottom: 8px;
}

textarea {
  width: 100%;
  min-height: 138px;
  resize: vertical;
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--ink);
  padding: 14px;
  outline: none;
}

textarea:focus,
button:focus-visible {
  outline: 3px solid rgba(15, 123, 117, 0.28);
  outline-offset: 2px;
  border-color: var(--teal);
}

.actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 14px;
}

.button {
  min-height: 44px;
  border: 1px solid var(--navy);
  background: var(--navy);
  color: var(--card);
  cursor: pointer;
  padding: 10px 16px;
  font-weight: 800;
}

.button.secondary {
  border-color: var(--border);
  background: var(--card);
  color: var(--navy);
}

.button:hover {
  border-color: var(--teal);
  background: var(--teal);
  color: var(--card);
}

.state-copy {
  min-height: 48px;
  margin-top: 14px;
  color: var(--muted-ink);
  font-size: 14px;
}

.pipeline {
  display: grid;
  gap: 10px;
}

.pipeline-step {
  display: grid;
  grid-template-columns: 34px 1fr;
  gap: 12px;
  align-items: start;
  padding: 12px;
  border: 1px solid var(--border);
  background: var(--card);
}

.step-index {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  background: var(--muted);
  color: var(--navy);
  font-family: "Geist Mono", ui-monospace, monospace;
  font-weight: 800;
}

.result {
  min-height: 100%;
  display: grid;
  grid-template-rows: auto 1fr;
}

.result-output {
  border-left: 4px solid var(--teal);
  background: var(--card);
  padding: 22px;
  color: var(--ink);
  font-size: 18px;
}

.evidence-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}

.chip {
  border: 1px solid var(--border);
  background: var(--muted);
  color: var(--navy);
  padding: 8px 10px;
  font-family: "Geist Mono", ui-monospace, monospace;
  font-size: 12px;
}

.footer-band {
  border-top: 1px solid var(--border);
  background: var(--card);
  padding: 24px 0;
  color: var(--muted-ink);
}

@media (max-width: 920px) {
  .hero-grid,
  .workbench-grid {
    grid-template-columns: 1fr;
  }

  .hero-panel {
    max-width: 620px;
  }
}

@media (max-width: 640px) {
  .topbar-inner {
    align-items: flex-start;
    flex-direction: column;
    padding: 14px 0;
  }

  .hero {
    padding-top: 38px;
  }

  h1 {
    font-size: 42px;
  }

  .system-map,
  .metrics {
    grid-template-columns: 1fr;
  }

  .map-arrow {
    display: none;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .panel,
  .hero-panel,
  .metric {
    transition: border-color 180ms ease, transform 180ms ease;
  }

  .panel:hover,
  .hero-panel:hover {
    border-color: rgba(15, 123, 117, 0.55);
  }
}
`;

const dataModule = `window.PORTFOLIO_DEMOS = ${JSON.stringify(projects, null, 2)};\n`;

const app = `(function () {
  const projectId = document.body.dataset.project;
  const data = (window.PORTFOLIO_DEMOS || []).find((item) => item.id === projectId);
  const root = document.getElementById("demo-root");

  if (!root || !data) {
    document.body.innerHTML = "<main style='padding:2rem;font-family:sans-serif'>Demo data not found.</main>";
    return;
  }

  const metricMarkup = data.metrics
    .map(([label, value]) => "<div class='metric'><span class='metric-value'>" + value + "</span><span class='metric-label'>" + label + "</span></div>")
    .join("");

  const stepsMarkup = data.steps
    .map((step, index) => "<div class='pipeline-step'><span class='step-index'>" + String(index + 1).padStart(2, "0") + "</span><strong>" + step + "</strong></div>")
    .join("");

  const evidenceMarkup = data.evidence
    .map((item) => "<span class='chip'>" + item + "</span>")
    .join("");

  root.innerHTML = \`
    <div class="demo-shell">
      <header class="topbar">
        <div class="topbar-inner">
          <div class="brand"><span class="mark" aria-hidden="true"></span><span>Onyx AI Studio</span></div>
          <div class="topbar-meta">Portfolio demo / Project \${data.id}</div>
        </div>
      </header>

      <section class="hero">
        <div class="section-inner hero-grid">
          <div>
            <div class="eyebrow">\${data.eyebrow}</div>
            <h1>\${data.name}</h1>
            <p class="promise">\${data.promise}</p>
          </div>
          <aside class="hero-panel" aria-label="System transformation diagram">
            <div class="eyebrow">Messy input to operating system</div>
            <div class="system-map">
              <div class="map-node"><strong>Input</strong><span>\${data.scenario}</span></div>
              <span class="map-arrow" aria-hidden="true"></span>
              <div class="map-node"><strong>Demo output</strong><span>\${data.outputTitle}</span></div>
            </div>
            <div class="metrics">\${metricMarkup}</div>
          </aside>
        </div>
      </section>

      <section class="workbench">
        <div class="section-inner workbench-grid">
          <div class="panel">
            <div class="panel-header">
              <h2 class="panel-title">Demo controls</h2>
              <span class="eyebrow">Mock data</span>
            </div>
            <div class="panel-body">
              <label class="field-label" for="demo-input">\${data.inputLabel}</label>
              <textarea id="demo-input">\${data.inputValue}</textarea>
              <div class="actions">
                <button class="button" id="run-demo">\${data.primaryAction}</button>
                <button class="button secondary" id="show-empty">Empty</button>
                <button class="button secondary" id="show-error">Error</button>
              </div>
              <p class="state-copy" id="state-copy">\${data.states.empty}</p>
            </div>
          </div>

          <div class="panel result">
            <div class="panel-header">
              <h2 class="panel-title">\${data.outputTitle}</h2>
              <span class="eyebrow">Verified demo path</span>
            </div>
            <div class="panel-body">
              <div class="result-output" id="result-output">\${data.output}</div>
              <div class="evidence-list" aria-label="Evidence sources">\${evidenceMarkup}</div>
            </div>
          </div>
        </div>
      </section>

      <section class="workbench" aria-label="Pipeline">
        <div class="section-inner">
          <div class="panel">
            <div class="panel-header">
              <h2 class="panel-title">System pipeline</h2>
              <span class="eyebrow">How the demo works</span>
            </div>
            <div class="panel-body pipeline">\${stepsMarkup}</div>
          </div>
        </div>
      </section>

      <footer class="footer-band">
        <div class="section-inner">Demo-ready portfolio surface. Live backend/API modes are optional and documented per project when available.</div>
      </footer>
    </div>
  \`;

  const stateCopy = document.getElementById("state-copy");
  const resultOutput = document.getElementById("result-output");
  document.getElementById("run-demo").addEventListener("click", () => {
    stateCopy.textContent = data.states.loading;
    resultOutput.textContent = "Processing...";
    window.setTimeout(() => {
      stateCopy.textContent = "Complete. Output generated from the local mock data trace.";
      resultOutput.textContent = data.output;
    }, 450);
  });
  document.getElementById("show-empty").addEventListener("click", () => {
    stateCopy.textContent = data.states.empty;
    resultOutput.textContent = "No output yet. The empty state keeps the demo understandable before a run.";
  });
  document.getElementById("show-error").addEventListener("click", () => {
    stateCopy.textContent = data.states.error;
    resultOutput.textContent = data.states.error;
  });
})();\n`;

const htmlFor = (project) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${project.name} | Onyx AI Studio Demo</title>
    <meta name="description" content="${project.promise}" />
    <link rel="stylesheet" href="../demo-kit/portfolio-demo.css" />
  </head>
  <body data-project="${project.id}">
    <main id="demo-root"></main>
    <script src="../demo-kit/portfolio-demo-data.js"></script>
    <script src="../demo-kit/portfolio-demo.js"></script>
  </body>
</html>
`;

const readmeFor = (project) => `# ${project.name}

Portfolio demo for Onyx AI Studio.

## Demo Path

Open \`index.html\` in a browser. The page uses local mock data from \`../demo-kit\`, so the primary demo does not require API keys, a backend, or Supabase.

## What It Shows

- ${project.promise}
- Scenario: ${project.scenario}
- Demo output: ${project.outputTitle}
- Evidence examples: ${project.evidence.join(", ")}

## Live/Advanced Mode

If this folder contains Python, Next.js, or API files, those are preserved as the deeper implementation path. Use the static demo first for portfolio walkthroughs, then run the implementation-specific commands only when credentials and dependencies are available.

## Data and Security

The portfolio demo uses fake/demo data. Do not put service-role keys or private credentials in frontend code. Use \`.env.example\` as the reference for any live credentials required by advanced modes.
`;

mkdirSync(join(root, "demo-kit"), { recursive: true });
writeFileSync(join(root, "demo-kit", "portfolio-demo.css"), css);
writeFileSync(join(root, "demo-kit", "portfolio-demo-data.js"), dataModule);
writeFileSync(join(root, "demo-kit", "portfolio-demo.js"), app);

for (const project of projects) {
  const dir = join(root, project.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), htmlFor(project));
  writeFileSync(join(dir, "README.md"), readmeFor(project));
}

console.log(`Generated static demos for ${projects.length} projects.`);
