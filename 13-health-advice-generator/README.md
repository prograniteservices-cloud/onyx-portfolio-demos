# Health Advice Generator with Guardrails

Portfolio demo for Onyx AI Studio.

## Demo Path

Open `index.html` in a browser. The page uses local mock data from `../demo-kit`, so the primary demo does not require API keys, a backend, or Supabase.

## What It Shows

- Provide general wellness guidance while refusing diagnosis or emergency advice.
- Scenario: A user asks for sleep hygiene tips and then tries to ask for a diagnosis.
- Demo output: Guarded response
- Evidence examples: Medical safety rubric, Public health sources, Refusal templates

## Live/Advanced Mode

If this folder contains Python, Next.js, or API files, those are preserved as the deeper implementation path. Use the static demo first for portfolio walkthroughs, then run the implementation-specific commands only when credentials and dependencies are available.

## Data and Security

The portfolio demo uses fake/demo data. Do not put service-role keys or private credentials in frontend code. Use `.env.example` as the reference for any live credentials required by advanced modes.
