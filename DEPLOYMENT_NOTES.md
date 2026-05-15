# Deployment Notes

## GitHub

- Repository: https://github.com/prograniteservices-cloud/onyx-portfolio-demos
- Default branch: `main`
- Initial commit: `a633cee` (`Complete portfolio demo suite`)

## Vercel

- Project name: `onyx-portfolio-demos`
- Scope: `barry-s-projects-5019c7c4`
- Production URL: https://onyx-portfolio-demos.vercel.app
- Vercel project dashboard: https://vercel.com/barry-s-projects-5019c7c4/onyx-portfolio-demos
- Framework: static / no framework detected
- Project root: `C:\Users\heath\Desktop\Projects\Portfolio`

## Local Run and Test Commands

Open the static site locally:

```powershell
Start-Process .\index.html
```

Validate the static demo contract:

```powershell
node scripts\validate-static-demos.mjs
node --check demo-kit\portfolio-demo.js
node --check demo-kit\portfolio-demo-data.js
node --check scripts\generate-static-demos.mjs
node --check scripts\validate-static-demos.mjs
python -m py_compile 06-hallucination-resistant-qa\ingest.py 06-hallucination-resistant-qa\qa.py
```

Security scan used before commit: strict key-pattern `rg` scan for Google/OpenAI-style keys, service-role strings, Supabase service-role strings, and machine-specific auth paths, excluding real env files and build/dependency folders.

## Live Verification

These URLs returned HTTP 200 after deployment:

- https://onyx-portfolio-demos.vercel.app
- https://onyx-portfolio-demos.vercel.app/01-personalized-research-assistant/index.html
- https://onyx-portfolio-demos.vercel.app/05-agentic-task-manager/index.html
- https://onyx-portfolio-demos.vercel.app/20-custom-knowledge-base/index.html

## Data and Backend Notes

- The deployed portfolio uses static HTML, CSS, and JavaScript.
- All demo content is mock/demo data from `demo-kit/portfolio-demo-data.js`.
- No backend, database, Supabase project, API keys, service-role keys, or paid Vercel services are required for the primary demo path.
- Advanced Python and Next.js implementations remain in the repo where they existed, but they are not required for the Vercel portfolio walkthrough.

## Safety Notes

- Real `.env`, `.env.local`, `node_modules`, `.next`, cache folders, Chroma stores, SQLite database files, and local Vercel metadata are ignored.
- `05-agentic-task-manager` previously contained its own nested Git repo. Its nested `.git` metadata was preserved locally as `05-agentic-task-manager/.git-local-backup/` and ignored so the parent portfolio repo could commit the project files normally for GitHub and Vercel.
- No manual steps are currently required for the static portfolio deployment.
