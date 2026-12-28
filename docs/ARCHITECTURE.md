# Architecture

## Design rule

Keep the production engine independent from AI assistants. AI tools help author scripts, project data, assets, and code; the engine owns deterministic scene construction, validation, and rendering.

## Proposed modules

| Module | Responsibility |
| --- | --- |
| Project format | Versioned project configuration, scenes, assets, timeline, and output settings |
| Asset library | Characters, models, textures, environments, fonts, and audio |
| PS2 visual layer | Low-poly rendering presets, texture treatment, lighting, fog, and post-processing |
| Scene and timeline | Scene sequencing, durations, transitions, and camera tracks |
| Animation | Character transforms, keyframes, and reusable animation clips |
| Audio | Narration, music, sound effects, mixing, and duration checks |
| Subtitle engine | Subtitle generation/import, timing, styling, safe areas, and validation |
| Renderer | Frame rendering, audio/video assembly, export, and output validation |
| CLI | Project creation, validation, preview, render, and diagnostics |
| AI integration | Portable assistant instructions first; optional MCP/adapters later |

## Technology direction

Initial candidates:
- TypeScript and Node.js for the CLI and orchestration.
- Three.js for real-time 3D scene construction.
- A browser composition/rendering layer for timeline-based video output.
- FFmpeg for audio processing, encoding, muxing, and media validation.

Dependencies are proposals, not locked decisions. Before implementation, test the smallest end-to-end render on the intended development environment and avoid adding heavyweight components without a demonstrated need.

## Portability

- Keep project files human-readable.
- Avoid vendor-specific APIs in the core.
- Use standard media formats and explicit versioned schemas.
- Keep rendering commands deterministic where possible.
- Allow rendering on a desktop or hosted machine even if development happens in Termux on Android.

## Initial repository layout

```text
ps2-studio-engine/
├── docs/
│   ├── ARCHITECTURE.md
│   └── ENGINE_SPEC.md
├── examples/
├── packages/
│   ├── cli/
│   ├── core/
│   ├── renderer/
│   ├── subtitles/
│   └── ps2-style/
├── AGENTS.md
├── README.md
└── ROADMAP.md
```

Create modules only when the first working vertical slice needs them; this layout is a target, not a demand to scaffold everything immediately.
