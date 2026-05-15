# Hallucination-Resistant Q&A

Portfolio demo for Onyx AI Studio.

## Demo Path

Open `index.html` in a browser. The page uses local mock data from `../demo-kit`, so the primary demo does not require API keys, a backend, or Supabase.

## What It Shows

- Answer only when source documents support the claim.
- Scenario: An employee asks a policy question that must be answered from the uploaded handbook.
- Demo output: Verified answer
- Evidence examples: Policy handbook, Prompt injection filter, Faithfulness rubric

## Live/Advanced Mode

If this folder contains Python, Next.js, or API files, those are preserved as the deeper implementation path. Use the static demo first for portfolio walkthroughs, then run the implementation-specific commands only when credentials and dependencies are available.

## Data and Security

The portfolio demo uses fake/demo data. Do not put service-role keys or private credentials in frontend code. Use `.env.example` as the reference for any live credentials required by advanced modes.
