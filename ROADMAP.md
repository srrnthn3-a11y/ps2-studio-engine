# Roadmap

## Phase 0 — Foundation
- [x] Create the GitHub repository.
- [x] Define project purpose and core requirements.
- [x] Establish AI-platform-independent contributor instructions.
- [x] Verify the reference repository's MIT license and review its public-facing architecture.
- [x] Keep this project clean-room: implement original code and project formats; do not copy reference source, API design, or documentation.
- [x] Select Node.js built-ins for the initial CLI foundation.
- [ ] Test rendering options on the intended development environment.

## Phase 1 — First vertical slice
- [x] Define a versioned project JSON format.
- [x] Validate project settings, portrait output, scene durations, and mandatory subtitle timing.
- [x] Add a sample vertical project and automated validation tests.
- [ ] Run the test suite in the development environment.
- [ ] Create one PS2-style test environment.
- [ ] Create one reusable low-poly character.
- [ ] Animate a short scene from project data.
- [ ] Add narration audio.
- [ ] Generate/import and validate subtitle readability and safe-area placement.
- [ ] Render a 9:16 MP4 and verify the output.

## Phase 2 — Production essentials
- [ ] Multiple scenes and transitions.
- [ ] Reusable character and environment presets.
- [ ] Camera keyframes and animation clips.
- [ ] Subtitle themes and safe-area presets.
- [ ] Audio mixing and render diagnostics.

## Phase 3 — AI workflows
- [ ] Portable prompt/task templates.
- [ ] Optional MCP server or adapter layer.
- [ ] Document workflows for Claude, ChatGPT, OpenCode, and Gemini.
- [ ] Keep all AI integrations optional.

## Development rule

Do not jump to later phases until the current phase has a working, tested result. Prefer a small end-to-end feature over a large collection of unfinished modules.
