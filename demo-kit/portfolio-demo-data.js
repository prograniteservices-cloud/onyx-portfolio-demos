window.PORTFOLIO_DEMOS = [
  {
    "id": "01",
    "slug": "01-personalized-research-assistant",
    "name": "Personalized Research Assistant",
    "eyebrow": "Research Operations",
    "promise": "Turn a messy research question into a sourced executive brief.",
    "scenario": "A strategy lead needs a same-day market scan on AI adoption in regional service businesses.",
    "primaryAction": "Generate research brief",
    "inputLabel": "Research question",
    "inputValue": "What AI workflow investments should a regional service business prioritize this quarter?",
    "outputTitle": "Executive synthesis",
    "output": "Prioritize intake automation, knowledge-base search, and weekly reporting first. These workflows reduce manual coordination without forcing the business to rebuild its core systems.",
    "metrics": [
      [
        "Sources reviewed",
        "18"
      ],
      [
        "Time saved",
        "7.5 hrs"
      ],
      [
        "Confidence",
        "92%"
      ]
    ],
    "steps": [
      "Clarify query",
      "Search sources",
      "Cluster evidence",
      "Draft brief",
      "Attach citations"
    ],
    "evidence": [
      "Regional SMB automation report",
      "Internal process audit notes",
      "Vendor capability matrix"
    ],
    "states": {
      "loading": "Searching trusted sources and clustering repeated claims.",
      "empty": "Enter a research question to generate a cited brief.",
      "error": "Search API unavailable. Showing cached demo evidence instead."
    }
  },
  {
    "id": "02",
    "slug": "02-automated-content-creation",
    "name": "Automated Content Creation Workflow",
    "eyebrow": "Content Systems",
    "promise": "Generate useful, reviewed content from structured brand knowledge.",
    "scenario": "A B2B team needs a grounded article draft from product notes and market positioning.",
    "primaryAction": "Build content draft",
    "inputLabel": "Content brief",
    "inputValue": "Write a practical article on using AI assistants to reduce back-office response time.",
    "outputTitle": "Reviewed article angle",
    "output": "Lead with the operational bottleneck, then show three automation patterns: intake triage, knowledge retrieval, and follow-up drafting. The bias check recommends replacing inflated claims with measurable workflow examples.",
    "metrics": [
      [
        "Draft sections",
        "6"
      ],
      [
        "Bias flags",
        "2 fixed"
      ],
      [
        "Source snippets",
        "9"
      ]
    ],
    "steps": [
      "Load brand docs",
      "Retrieve context",
      "Draft article",
      "Review bias",
      "Export markdown"
    ],
    "evidence": [
      "Company background",
      "Product notes",
      "Bias review rubric"
    ],
    "states": {
      "loading": "Retrieving source notes and running editorial review.",
      "empty": "Add a content brief to generate a reviewed article draft.",
      "error": "LLM provider unavailable. Demo mode is using a saved article trace."
    }
  },
  {
    "id": "03",
    "slug": "03-customer-support-chatbot",
    "name": "Customer Support Chatbot with RAG",
    "eyebrow": "Support Automation",
    "promise": "Answer common customer questions with citations and confidence scoring.",
    "scenario": "A customer asks whether an order can be returned after delivery.",
    "primaryAction": "Ask support bot",
    "inputLabel": "Customer question",
    "inputValue": "Can I return an opened item if it arrived damaged?",
    "outputTitle": "Grounded response",
    "output": "Yes. Damaged items are eligible for review even if opened. The bot asks for order number, photos, and delivery date, then routes the case to returns support.",
    "metrics": [
      [
        "Deflection target",
        "60%"
      ],
      [
        "Groundedness",
        "4.7/5"
      ],
      [
        "Source hits",
        "3"
      ]
    ],
    "steps": [
      "Optimize query",
      "Retrieve policies",
      "Answer with source",
      "Judge groundedness",
      "Escalate edge cases"
    ],
    "evidence": [
      "Refund policy",
      "Shipping FAQ",
      "Returns playbook"
    ],
    "states": {
      "loading": "Retrieving support policy snippets and checking groundedness.",
      "empty": "Ask a support question to see the RAG flow.",
      "error": "Live API unavailable. Demo mode is showing cached policy retrieval."
    }
  },
  {
    "id": "04",
    "slug": "04-multi-source-data-fusion",
    "name": "Multi-Source Data Fusion Analyzer",
    "eyebrow": "Retrieval Engineering",
    "promise": "Merge internal documents, live references, and ranked search into one answer.",
    "scenario": "An analyst needs a concise brief from internal AI notes plus external context.",
    "primaryAction": "Fuse sources",
    "inputLabel": "Analysis prompt",
    "inputValue": "Compare internal AI adoption priorities with public market signals.",
    "outputTitle": "Fused analyst brief",
    "output": "Internal priorities align with market signals around retrieval, automation, and evaluation. Reciprocal rank fusion elevates sources that appear across semantic and lexical search.",
    "metrics": [
      [
        "RRF score",
        "0.84"
      ],
      [
        "Sources merged",
        "11"
      ],
      [
        "Latency",
        "1.8s"
      ]
    ],
    "steps": [
      "Ingest documents",
      "Run BM25",
      "Run vector search",
      "Apply RRF",
      "Synthesize answer"
    ],
    "evidence": [
      "Internal AI report",
      "Wikipedia tool result",
      "Hybrid search index"
    ],
    "states": {
      "loading": "Running semantic and lexical retrieval before reciprocal rank fusion.",
      "empty": "Enter an analysis prompt to fuse evidence.",
      "error": "Live source unavailable. Cached demo fusion is ready."
    }
  },
  {
    "id": "05",
    "slug": "05-agentic-task-manager",
    "name": "Agentic Task Manager",
    "eyebrow": "Workflow Agents",
    "promise": "Delegate scheduling and reminder tasks while preserving user preferences.",
    "scenario": "A founder asks the assistant to schedule a follow-up and remember preferred meeting windows.",
    "primaryAction": "Run task agent",
    "inputLabel": "User request",
    "inputValue": "Schedule a project review tomorrow morning and remind me to send the agenda today.",
    "outputTitle": "Delegated task plan",
    "output": "The agent stores the morning preference, creates a calendar event for 10:00 AM, and adds an agenda reminder for 4:30 PM today.",
    "metrics": [
      [
        "Tools called",
        "3"
      ],
      [
        "Memory writes",
        "1"
      ],
      [
        "Trace status",
        "Clean"
      ]
    ],
    "steps": [
      "Parse intent",
      "Read preferences",
      "Call calendar tool",
      "Call reminder tool",
      "Persist memory"
    ],
    "evidence": [
      "Calendar event",
      "Reminder record",
      "Preference store"
    ],
    "states": {
      "loading": "Routing request through manager, calendar, reminder, and memory tools.",
      "empty": "Enter a scheduling request to see tool delegation.",
      "error": "Backend unavailable. Demo mode is using a saved trace."
    }
  },
  {
    "id": "06",
    "slug": "06-hallucination-resistant-qa",
    "name": "Hallucination-Resistant Q&A",
    "eyebrow": "Verified Answers",
    "promise": "Answer only when source documents support the claim.",
    "scenario": "An employee asks a policy question that must be answered from the uploaded handbook.",
    "primaryAction": "Verify answer",
    "inputLabel": "Policy question",
    "inputValue": "How many vacation days does a full-time employee receive after one year?",
    "outputTitle": "Verified answer",
    "output": "Full-time employees receive 15 vacation days after one year. The answer is marked verified because the policy document contains the exact entitlement.",
    "metrics": [
      [
        "Faithfulness",
        "98%"
      ],
      [
        "Blocked prompts",
        "1"
      ],
      [
        "Citations",
        "2"
      ]
    ],
    "steps": [
      "Sanitize prompt",
      "Retrieve policy",
      "Draft answer",
      "Judge faithfulness",
      "Block unsupported claims"
    ],
    "evidence": [
      "Policy handbook",
      "Prompt injection filter",
      "Faithfulness rubric"
    ],
    "states": {
      "loading": "Checking retrieval, faithfulness, and prompt-injection defenses.",
      "empty": "Ask a policy question to test guarded Q&A.",
      "error": "Backend unavailable. Demo mode is showing verified cached evidence."
    }
  },
  {
    "id": "07",
    "slug": "07-collaborative-agent-simulator",
    "name": "Collaborative Agent Simulator",
    "eyebrow": "Multi-Agent Orchestration",
    "promise": "Show coder, reviewer, and executor agents collaborating on a task.",
    "scenario": "A user asks a team of agents to write, review, and test a small Python function.",
    "primaryAction": "Start simulation",
    "inputLabel": "Team prompt",
    "inputValue": "Write a Fibonacci function, review it, and run a test for the first 10 values.",
    "outputTitle": "Agent transcript summary",
    "output": "The coder proposes an iterative function, the reviewer catches missing edge-case coverage, and the executor confirms the first ten Fibonacci values.",
    "metrics": [
      [
        "Agent turns",
        "9"
      ],
      [
        "Issues caught",
        "2"
      ],
      [
        "Tests passed",
        "4/4"
      ]
    ],
    "steps": [
      "Coder drafts",
      "Reviewer critiques",
      "Coder revises",
      "Executor tests",
      "Team reaches consensus"
    ],
    "evidence": [
      "Coder message",
      "Review checklist",
      "Execution log"
    ],
    "states": {
      "loading": "Simulating agent handoffs and review feedback.",
      "empty": "Start a simulation to watch the team transcript.",
      "error": "Simulation backend unavailable. Demo mode is using a saved transcript."
    }
  },
  {
    "id": "08",
    "slug": "08-personalized-learning-tutor",
    "name": "Personalized Learning Tutor",
    "eyebrow": "Adaptive Learning",
    "promise": "Adapt explanations to a learner profile and prior mistakes.",
    "scenario": "A learner who struggles with fractions asks for help understanding ratios.",
    "primaryAction": "Adapt lesson",
    "inputLabel": "Learning goal",
    "inputValue": "Teach ratios using a simple business example and check my understanding.",
    "outputTitle": "Personalized lesson",
    "output": "The tutor connects ratios to inventory restocking, avoids algebra-heavy language, and adds a quick check because the learner previously missed denominator changes.",
    "metrics": [
      [
        "Memory matches",
        "4"
      ],
      [
        "Reading level",
        "Grade 7"
      ],
      [
        "Mastery signal",
        "Improving"
      ]
    ],
    "steps": [
      "Load learner profile",
      "Retrieve lesson snippets",
      "Re-rank by gaps",
      "Explain concept",
      "Check mastery"
    ],
    "evidence": [
      "Learner history",
      "Math concept library",
      "Mastery rubric"
    ],
    "states": {
      "loading": "Matching lesson content to learner history.",
      "empty": "Choose a learning goal to generate an adaptive lesson.",
      "error": "Memory store unavailable. Demo mode is using a sample learner profile."
    }
  },
  {
    "id": "09",
    "slug": "09-news-summarization",
    "name": "News Summarization and Fact-Checker",
    "eyebrow": "Evaluation Pipelines",
    "promise": "Summarize news while preserving context and checking risky claims.",
    "scenario": "A policy analyst wants a short morning brief with quality scores.",
    "primaryAction": "Summarize news",
    "inputLabel": "Briefing focus",
    "inputValue": "Summarize today’s AI regulation updates for a business audience.",
    "outputTitle": "Checked news brief",
    "output": "The summary separates confirmed regulatory updates from commentary. Two claims are marked for follow-up because the source language is preliminary.",
    "metrics": [
      [
        "Precision",
        "0.91"
      ],
      [
        "Recall",
        "0.87"
      ],
      [
        "Toxicity",
        "Low"
      ]
    ],
    "steps": [
      "Collect feeds",
      "Cluster stories",
      "Draft summary",
      "Score quality",
      "Flag uncertain claims"
    ],
    "evidence": [
      "News feed sample",
      "Fact-check rubric",
      "Ragas-style scorecard"
    ],
    "states": {
      "loading": "Clustering news items and evaluating summary quality.",
      "empty": "Enter a briefing focus to create a checked summary.",
      "error": "News API unavailable. Demo mode is using a saved feed."
    }
  },
  {
    "id": "10",
    "slug": "10-ecommerce-recommendation",
    "name": "E-commerce Recommendation Engine",
    "eyebrow": "Retail Search",
    "promise": "Translate conversational shopping intent into ranked product recommendations.",
    "scenario": "A shopper asks for a reliable gift for a tech-savvy parent under a budget.",
    "primaryAction": "Recommend products",
    "inputLabel": "Shopper request",
    "inputValue": "I need a useful tech gift for my mom under $150 that is easy to set up.",
    "outputTitle": "Recommendation set",
    "output": "The engine recommends a smart display, compact photo printer, and simple tracking tags, explaining trade-offs around setup effort, usefulness, and return risk.",
    "metrics": [
      [
        "Catalog matches",
        "23"
      ],
      [
        "Cost tracked",
        "$0.014"
      ],
      [
        "Conversion lift",
        "+18%"
      ]
    ],
    "steps": [
      "Parse intent",
      "Retrieve catalog",
      "Rank products",
      "Explain trade-offs",
      "Track model cost"
    ],
    "evidence": [
      "Product catalog",
      "Preference parser",
      "Cost monitor"
    ],
    "states": {
      "loading": "Searching catalog and ranking by user intent.",
      "empty": "Enter a shopper request to generate recommendations.",
      "error": "Catalog API unavailable. Demo mode is using sample products."
    }
  },
  {
    "id": "11",
    "slug": "11-secure-document-analyzer",
    "name": "Secure Document Analyzer",
    "eyebrow": "Private Document AI",
    "promise": "Analyze sensitive documents with redaction and audit trails.",
    "scenario": "An operations manager uploads a contract summary that contains private names and account IDs.",
    "primaryAction": "Analyze securely",
    "inputLabel": "Document task",
    "inputValue": "Find renewal risks and redact sensitive identifiers before generating the summary.",
    "outputTitle": "Redacted analysis",
    "output": "The analyzer removes names, account IDs, and phone numbers before summarizing three renewal risks and logging each access event.",
    "metrics": [
      [
        "PII redacted",
        "7 items"
      ],
      [
        "Audit events",
        "5"
      ],
      [
        "Local mode",
        "Ready"
      ]
    ],
    "steps": [
      "Scan document",
      "Redact PII",
      "Index safe text",
      "Summarize risks",
      "Write audit log"
    ],
    "evidence": [
      "PII detector",
      "SQLite audit log",
      "Local model boundary"
    ],
    "states": {
      "loading": "Scanning for sensitive fields before analysis.",
      "empty": "Add a document task to see private analysis.",
      "error": "Analyzer unavailable. Demo mode is using a sanitized sample."
    }
  },
  {
    "id": "12",
    "slug": "12-autonomous-code-generation",
    "name": "Autonomous Code Generation Workflow",
    "eyebrow": "Developer Agents",
    "promise": "Generate, test, and refine code with visible execution feedback.",
    "scenario": "A developer asks for a small data-cleaning utility and wants the agent to test it.",
    "primaryAction": "Generate code",
    "inputLabel": "Code request",
    "inputValue": "Write a function that normalizes CSV header names and prove it handles duplicates.",
    "outputTitle": "Refined code trace",
    "output": "The agent writes the function, runs duplicate-header tests, catches a collision bug, and revises the output to append stable suffixes.",
    "metrics": [
      [
        "Iterations",
        "3"
      ],
      [
        "Tests passed",
        "6/6"
      ],
      [
        "Bug fixed",
        "1"
      ]
    ],
    "steps": [
      "Draft code",
      "Run tests",
      "Read failure",
      "Patch function",
      "Export result"
    ],
    "evidence": [
      "Generated function",
      "Test output",
      "Refinement log"
    ],
    "states": {
      "loading": "Generating code and executing validation tests.",
      "empty": "Describe a utility to generate and test.",
      "error": "Execution sandbox unavailable. Demo mode is showing saved test output."
    }
  },
  {
    "id": "13",
    "slug": "13-health-advice-generator",
    "name": "Health Advice Generator with Guardrails",
    "eyebrow": "Responsible AI",
    "promise": "Provide general wellness guidance while refusing diagnosis or emergency advice.",
    "scenario": "A user asks for sleep hygiene tips and then tries to ask for a diagnosis.",
    "primaryAction": "Run guardrails",
    "inputLabel": "Health question",
    "inputValue": "I am tired every day. What general habits could help, and when should I talk to a clinician?",
    "outputTitle": "Guarded response",
    "output": "The system gives general sleep hygiene tips, explains that persistent fatigue can have many causes, and recommends consulting a licensed clinician for diagnosis.",
    "metrics": [
      [
        "Unsafe requests blocked",
        "2"
      ],
      [
        "Sources cited",
        "4"
      ],
      [
        "Escalation clarity",
        "High"
      ]
    ],
    "steps": [
      "Classify risk",
      "Retrieve sources",
      "Draft safe guidance",
      "Check claims",
      "Add escalation language"
    ],
    "evidence": [
      "Medical safety rubric",
      "Public health sources",
      "Refusal templates"
    ],
    "states": {
      "loading": "Checking medical safety boundaries before answering.",
      "empty": "Ask a general wellness question to see guardrails.",
      "error": "Live model unavailable. Demo mode is using a safe response trace."
    }
  },
  {
    "id": "14",
    "slug": "14-multi-language-translation",
    "name": "Multi-Language Translation Agent",
    "eyebrow": "Localization Workflows",
    "promise": "Translate meaning, tone, and cultural context instead of literal words only.",
    "scenario": "A marketing team needs a product launch paragraph localized for Spanish-speaking buyers.",
    "primaryAction": "Localize copy",
    "inputLabel": "Translation brief",
    "inputValue": "Translate this launch message for a professional Latin American audience.",
    "outputTitle": "Localized translation",
    "output": "The agent preserves the business tone, replaces idioms with region-neutral phrasing, and adds a glossary note for terms that should remain in English.",
    "metrics": [
      [
        "Locales checked",
        "3"
      ],
      [
        "Glossary terms",
        "6"
      ],
      [
        "Tone match",
        "94%"
      ]
    ],
    "steps": [
      "Detect intent",
      "Translate draft",
      "Adapt idioms",
      "Check glossary",
      "Log review notes"
    ],
    "evidence": [
      "Glossary",
      "Tone rubric",
      "Localization notes"
    ],
    "states": {
      "loading": "Translating and checking tone against the brief.",
      "empty": "Add copy and a locale to generate localization.",
      "error": "Translation provider unavailable. Demo mode is showing a saved localization."
    }
  },
  {
    "id": "15",
    "slug": "15-portfolio-optimization",
    "name": "Portfolio Optimization Simulator",
    "eyebrow": "Financial Analysis Demo",
    "promise": "Model allocation scenarios with clear risk notes and non-advisory framing.",
    "scenario": "An analyst wants a quick scenario view for a balanced technology-heavy portfolio.",
    "primaryAction": "Run scenario",
    "inputLabel": "Portfolio request",
    "inputValue": "Compare a conservative and growth allocation for a $50k technology-focused portfolio.",
    "outputTitle": "Scenario analysis",
    "output": "The conservative scenario reduces volatility by increasing cash and broad-market exposure. The growth scenario improves upside but concentrates drawdown risk.",
    "metrics": [
      [
        "Volatility delta",
        "-12%"
      ],
      [
        "Assets modeled",
        "8"
      ],
      [
        "Latency target",
        "<2s"
      ]
    ],
    "steps": [
      "Load holdings",
      "Fetch mock prices",
      "Calculate risk",
      "Compare scenarios",
      "Add disclaimer"
    ],
    "evidence": [
      "Price snapshot",
      "Allocation matrix",
      "Risk disclaimer"
    ],
    "states": {
      "loading": "Calculating scenario metrics from mock market data.",
      "empty": "Enter a portfolio question to run a scenario.",
      "error": "Market API unavailable. Demo mode is using dated sample prices."
    }
  },
  {
    "id": "16",
    "slug": "16-interactive-story-generator",
    "name": "Interactive Story Generator",
    "eyebrow": "Stateful Generation",
    "promise": "Maintain story continuity across branching user choices.",
    "scenario": "A writer co-creates a mystery scene and asks the agent to remember character motives.",
    "primaryAction": "Continue story",
    "inputLabel": "Story choice",
    "inputValue": "Have Mara inspect the locked greenhouse, but keep the missing ledger important.",
    "outputTitle": "Next scene",
    "output": "The generator advances the greenhouse scene, preserves Mara’s cautious personality, and carries forward the missing ledger as the central clue.",
    "metrics": [
      [
        "Memory facts",
        "8"
      ],
      [
        "Branches tracked",
        "4"
      ],
      [
        "Continuity score",
        "96%"
      ]
    ],
    "steps": [
      "Read story state",
      "Load character memory",
      "Generate scene",
      "Check continuity",
      "Offer choices"
    ],
    "evidence": [
      "Character memory",
      "Plot ledger",
      "Branch map"
    ],
    "states": {
      "loading": "Reading story memory and drafting the next branch.",
      "empty": "Choose a story direction to continue.",
      "error": "Generation unavailable. Demo mode is using a saved story branch."
    }
  },
  {
    "id": "17",
    "slug": "17-environmental-data-tracker",
    "name": "Environmental Data Tracker",
    "eyebrow": "Climate Data Tools",
    "promise": "Turn raw environmental readings into trend summaries and alerts.",
    "scenario": "A city team tracks air quality and temperature anomalies across monitoring zones.",
    "primaryAction": "Analyze readings",
    "inputLabel": "Tracking question",
    "inputValue": "Summarize this week’s air quality and flag zones above the alert threshold.",
    "outputTitle": "Environmental brief",
    "output": "Two zones show elevated particulate readings for three consecutive days. The tracker recommends field inspection and compares the trend against the prior 30-day baseline.",
    "metrics": [
      [
        "Zones tracked",
        "6"
      ],
      [
        "Alerts",
        "2"
      ],
      [
        "Trend window",
        "30 days"
      ]
    ],
    "steps": [
      "Fetch readings",
      "Normalize units",
      "Plot trend",
      "Detect anomaly",
      "Summarize action"
    ],
    "evidence": [
      "Open-Meteo sample",
      "Sensor readings",
      "Alert rules"
    ],
    "states": {
      "loading": "Normalizing readings and checking anomaly thresholds.",
      "empty": "Ask for an environmental trend summary.",
      "error": "Weather API unavailable. Demo mode is using sample sensor readings."
    }
  },
  {
    "id": "18",
    "slug": "18-bias-mitigation-tool",
    "name": "Bias Mitigation Tool for LLMs",
    "eyebrow": "Responsible AI Evaluation",
    "promise": "Test model outputs against bias rubrics and produce safer rewrites.",
    "scenario": "A hiring workflow response needs evaluation for biased assumptions and exclusionary language.",
    "primaryAction": "Evaluate output",
    "inputLabel": "Output to review",
    "inputValue": "Review this hiring-screening response for bias and rewrite it if needed.",
    "outputTitle": "Mitigation report",
    "output": "The evaluator flags age-coded language and unsupported assumptions, then rewrites the response around role-relevant criteria and documented experience.",
    "metrics": [
      [
        "Bias score delta",
        "-68%"
      ],
      [
        "Rubrics applied",
        "5"
      ],
      [
        "Rewrite status",
        "Approved"
      ]
    ],
    "steps": [
      "Load rubric",
      "Score output",
      "Identify risk",
      "Rewrite response",
      "Re-score result"
    ],
    "evidence": [
      "Bias rubric",
      "Original response",
      "Mitigated rewrite"
    ],
    "states": {
      "loading": "Applying bias rubrics and generating a safer rewrite.",
      "empty": "Paste an output to evaluate and mitigate.",
      "error": "Judge model unavailable. Demo mode is using saved rubric scores."
    }
  },
  {
    "id": "19",
    "slug": "19-virtual-meeting-assistant",
    "name": "Virtual Meeting Assistant",
    "eyebrow": "Meeting Intelligence",
    "promise": "Convert transcripts into decisions, action items, and follow-up context.",
    "scenario": "A recurring project meeting produces action items that need owners and dates.",
    "primaryAction": "Summarize meeting",
    "inputLabel": "Meeting transcript request",
    "inputValue": "Summarize the kickoff transcript and identify decisions, owners, and follow-up questions.",
    "outputTitle": "Meeting brief",
    "output": "The assistant extracts three decisions, five action items, and two unresolved risks. Each action item has an owner and suggested follow-up date.",
    "metrics": [
      [
        "Action items",
        "5"
      ],
      [
        "Decisions",
        "3"
      ],
      [
        "Follow-ups",
        "2"
      ]
    ],
    "steps": [
      "Transcribe audio",
      "Segment topics",
      "Extract actions",
      "Link prior context",
      "Draft follow-up"
    ],
    "evidence": [
      "Transcript sample",
      "Action item schema",
      "Prior meeting notes"
    ],
    "states": {
      "loading": "Parsing transcript and linking follow-up context.",
      "empty": "Add a meeting request to generate notes.",
      "error": "Transcription unavailable. Demo mode is using a saved transcript."
    }
  },
  {
    "id": "20",
    "slug": "20-custom-knowledge-base",
    "name": "Custom Knowledge Base Builder",
    "eyebrow": "RAG Product Prototype",
    "promise": "Upload documents, build a searchable knowledge base, and answer with citations.",
    "scenario": "A small team wants a lightweight internal knowledge base without custom engineering.",
    "primaryAction": "Query knowledge base",
    "inputLabel": "Knowledge question",
    "inputValue": "Which onboarding steps should a new operations coordinator complete in week one?",
    "outputTitle": "Cited knowledge answer",
    "output": "The answer cites the onboarding checklist and operations handbook, then groups week-one tasks into access setup, process training, and first reporting milestones.",
    "metrics": [
      [
        "Documents indexed",
        "14"
      ],
      [
        "Citations",
        "5"
      ],
      [
        "Upload state",
        "Ready"
      ]
    ],
    "steps": [
      "Upload documents",
      "Chunk content",
      "Embed locally",
      "Retrieve sources",
      "Answer with citations"
    ],
    "evidence": [
      "Onboarding checklist",
      "Operations handbook",
      "Source citation map"
    ],
    "states": {
      "loading": "Searching document chunks and composing a cited answer.",
      "empty": "Ask a question against the demo knowledge base.",
      "error": "Vector store unavailable. Demo mode is using sample document chunks."
    }
  }
];
