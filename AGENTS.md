# Instructions for AI coding agents

These instructions apply to Claude Code, OpenCode, Gemini CLI, ChatGPT-assisted coding, and other repository-aware coding agents.

## Before changing code

1. Read `README.md`, `ROADMAP.md`, and the relevant documents in `docs/`.
2. Inspect the existing repository and current implementation before editing.
3. Identify the smallest change that satisfies the request.
4. Do not rebuild, rename, or replace unrelated parts of the project.
5. Do not add dependencies without explaining why they are needed.

## Engineering rules

- Preserve the project's modular, AI-platform-independent design.
- Keep core rendering independent from paid AI APIs.
- Treat synchronized, readable subtitles as mandatory by default.
- Keep project formats versioned and documented.
- Prefer small modules, clear interfaces, and automated tests.
- Do not claim a feature works unless it has been run and verified.
- Do not commit secrets, API keys, personal data, or generated heavy media files.

## Workflow

1. Inspect.
2. State a concise implementation plan.
3. Make the smallest focused change.
4. Run relevant tests or validation.
5. Report changed files, test results, known issues, and the next step.

## Scope control

Do not implement future roadmap phases unless explicitly requested. Ask before destructive changes, major architectural changes, paid services, or actions that publish private information.
