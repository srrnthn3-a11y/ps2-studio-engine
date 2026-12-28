# Engine Specification

## 1. Purpose

PS2 Studio Engine is a reusable video-production system for creating short-form and cinematic videos with a recognizable PlayStation 2-era visual style. It is not an emulator and does not need original PlayStation 2 hardware.

## 2. Core output

- MP4 video.
- Default aspect ratio: **9:16 vertical**.
- Configurable resolution and frame rate.
- Narration and optional music/sound effects.
- Subtitles are **mandatory by default** for every generated video.

## 3. Visual direction

The visual system should support:
- Low-polygon characters and environments.
- Deliberately low-resolution textures.
- Affine-style texture wobble or other configurable retro texture treatments.
- Vertex-lit or simple baked-lighting looks.
- Hard-edged shadows, fog, restrained post-processing, and cinematic camera movement.
- PS2-era color grading and restrained film/grain effects.

The style must be configurable per project rather than hard-coded into every scene.

## 4. Production pipeline

1. Read and validate a project definition.
2. Load assets and reusable character/environment presets.
3. Build scenes and timeline.
4. Apply camera movement, character animation, and transitions.
5. Load narration and other audio tracks.
6. Generate or import subtitle text and timing.
7. Validate subtitle synchronization, readability, and safe-area placement.
8. Render frames and combine audio into the final video.
9. Run output validation and report errors clearly.

A render must fail validation if required subtitles are missing or invalid, unless a future explicit project-level override is introduced.

## 5. Subtitle requirements

Subtitles are a first-class engine component, not an optional finishing step.

- Generate subtitle segments from the narration script or accept supplied timed segments.
- Support word-level timing when available and sentence/phrase timing as a fallback.
- Keep subtitle timing synchronized with narration.
- Provide configurable font, size, weight, outline/background, and line width.
- Keep text inside platform-safe margins.
- Avoid covering important faces or visual focal points where layout metadata allows.
- Validate missing text, invalid timestamps, overlaps, out-of-range segments, and unreadable line lengths.
- Include subtitles in the rendered video by default.

## 6. AI compatibility

The engine must not depend on one AI vendor or coding assistant.

- Keep the source of truth in ordinary repository files.
- Provide a documented CLI and stable project format.
- Keep AI instructions in portable Markdown.
- Provide optional adapters or MCP integration later; core rendering must work without them.
- Never require Claude, ChatGPT, OpenCode, or Gemini to be running during a render.

## 7. Non-goals for the MVP

- A full 3D modeling application.
- A general-purpose game engine.
- Training custom AI models.
- Requiring a paid generative-AI service to render.
- Building every editing feature before the first end-to-end video works.

## 8. MVP acceptance criteria

The MVP is complete when a sample project can:
- Load a PS2-style scene and reusable character.
- Animate a short sequence from project data.
- Include narration and synchronized, readable subtitles.
- Render a valid 9:16 MP4.
- Run through documented commands.
- Pass automated checks for project validity and subtitle timing.
