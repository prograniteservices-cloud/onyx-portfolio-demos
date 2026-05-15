# Project State: Onyx Task OS

## Post-Mortem 2: High-End Redesign Failure (2026-05-07)
- **Failure Cause**: Agent performed a "shallow mimicry" instead of a "system inheritance."
- **Design Violation**: Ignored the actual component implementations (e.g., `ScrollReveal`, `glass-panel` specific CSS, `paper-grain`) in `onyx-ai-studio-site`. 
- **Tooling Failure**: Did not run the `antigravity-design-expert` or `ui-ux-pro-max` scripts to generate the design system; instead, manually wrote basic components that lacked the depth and "crystalline" feel of the brand.
- **Component Accuracy**: Components created (`Sidebar.tsx`, `ChatStage.tsx`) were functional but aesthetically "cheap" compared to the reference site's luxury standards. They lacked the subtle motion, depth, and typography hierarchy defined in the brand.

## Current Status
- **Phase**: 1 (Locally Functional Prototype)
- **UI**: ❌ DOUBLE REDESIGN FAILURE. Current UI is a low-fidelity imitation of the brand.
- **Backend**: LangGraph Agent (Python) + FastAPI
- **Memory**: Hybrid Editorial Memory (SQLite Session + Markdown Vault)

## Recovery Plan (v3)
- [ ] **Surgical Extraction**: Directly import or copy the core UI primitives (`glass-panel`, `glass-card`, `ScrollReveal`) from `onyx-ai-studio-site/src/components`.
- [ ] **Script Execution**: Execute the `ui-ux-pro-max` search script for "luxury B2B AI dashboard" to get the exact reasoning for component placement and motion.
- [ ] **Vibe Check**: Implement the `paper-grain` overlay and the specific "Liquid" motion patterns that make the reference site feel premium.
- [ ] **Obsidian Alignment**: Rebuild the Sidebar to match the actual UX of Obsidian/AI Studio, not just a list of folders.

## Future Roadmap (High Priority)
- [ ] **Cloud Hosting**: Deploy to Vercel/Cloud Provider when capital is available.
- [ ] **Obsidian Bridge**: Implement a formal Obsidian Plugin bridge to sync local vault data with the hosted web app.
- [ ] **Global Rollout**: Use this "Onyx Template" as the standard for all 20 portfolio projects.

## Launch Instructions
- Run `start_onyx_os.bat` from the root directory to boot both servers and open the dashboard.
