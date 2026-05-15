# Portfolio Demo Guide

This portfolio now has a dependable static demo path for all 20 projects.

## Recommended Demo Path

Open any project folder and launch `index.html` in a browser. Each page uses shared Onyx AI Studio assets from `../demo-kit` and local mock data, so the demo does not require API keys, live APIs, Supabase, or background services.

Best first walkthrough:

1. `05-agentic-task-manager/index.html` - workflow agent and memory/tool delegation.
2. `06-hallucination-resistant-qa/index.html` - guardrails, verified answers, and blocked unsafe states.
3. `04-multi-source-data-fusion/index.html` - hybrid retrieval and reciprocal rank fusion.
4. `03-customer-support-chatbot/index.html` - practical support RAG demo.
5. `20-custom-knowledge-base/index.html` - full-stack RAG product concept.

## All Project Demo Paths

| # | Project | Demo Path |
|---|---|---|
| 01 | Personalized Research Assistant | `01-personalized-research-assistant/index.html` |
| 02 | Automated Content Creation | `02-automated-content-creation/index.html` |
| 03 | Customer Support Chatbot with RAG | `03-customer-support-chatbot/index.html` |
| 04 | Multi-Source Data Fusion Analyzer | `04-multi-source-data-fusion/index.html` |
| 05 | Agentic Task Manager | `05-agentic-task-manager/index.html` |
| 06 | Hallucination-Resistant Q&A | `06-hallucination-resistant-qa/index.html` |
| 07 | Collaborative Agent Simulator | `07-collaborative-agent-simulator/index.html` |
| 08 | Personalized Learning Tutor | `08-personalized-learning-tutor/index.html` |
| 09 | News Summarization and Fact-Checker | `09-news-summarization/index.html` |
| 10 | E-commerce Recommendation Engine | `10-ecommerce-recommendation/index.html` |
| 11 | Secure Document Analyzer | `11-secure-document-analyzer/index.html` |
| 12 | Autonomous Code Generation Workflow | `12-autonomous-code-generation/index.html` |
| 13 | Health Advice Generator with Guardrails | `13-health-advice-generator/index.html` |
| 14 | Multi-Language Translation Agent | `14-multi-language-translation/index.html` |
| 15 | Portfolio Optimization Simulator | `15-portfolio-optimization/index.html` |
| 16 | Interactive Story Generator | `16-interactive-story-generator/index.html` |
| 17 | Environmental Data Tracker | `17-environmental-data-tracker/index.html` |
| 18 | Bias Mitigation Tool for LLMs | `18-bias-mitigation-tool/index.html` |
| 19 | Virtual Meeting Assistant | `19-virtual-meeting-assistant/index.html` |
| 20 | Custom Knowledge Base Builder | `20-custom-knowledge-base/index.html` |

## Static Demo Assets

- `demo-kit/portfolio-demo.css` - shared Onyx AI Studio visual system.
- `demo-kit/portfolio-demo-data.js` - local mock content for all 20 projects.
- `demo-kit/portfolio-demo.js` - shared renderer and demo-state interactions.
- `scripts/generate-static-demos.mjs` - regenerates all project `index.html` and README demo notes.
- `scripts/validate-static-demos.mjs` - verifies the static demo contract.

## Validation Commands

Run from the portfolio root:

```powershell
node --check demo-kit\portfolio-demo.js
node --check demo-kit\portfolio-demo-data.js
node --check scripts\generate-static-demos.mjs
node --check scripts\validate-static-demos.mjs
node scripts\validate-static-demos.mjs
```

## Advanced Modes

Some projects also include Python, FastAPI, or Next.js implementations. Treat those as advanced/deeper proof paths. Use the static demo for client and portfolio walkthroughs, then run project-specific backend/frontend commands only when dependencies and credentials are available.

Security rules for advanced modes:

- Keep secrets in `.env` or `.env.local`.
- Use `.env.example` for documentation.
- Never expose service-role keys in frontend code.
- Prefer mock JSON data unless a backend clearly improves the demo.
