# PS2 Studio Engine

An open, AI-platform-independent video production engine focused on the visual language of the PlayStation 2 era.

Create cinematic, low-poly scenes, animate reusable characters, add narration and **mandatory synchronized subtitles**, and render shareable videos.

## Project principles

- **PS2-inspired, not a PS2 emulator:** recreate the era's visual style with modern, portable rendering technology.
- **AI-platform independent:** Claude, ChatGPT, OpenCode, Gemini, and other assistants can work with the same project files and command-line interface.
- **Local-first:** the production pipeline should not require a paid AI API to render a video.
- **Modular:** scenes, characters, animation, audio, subtitles, and rendering remain separate components.
- **Small, testable releases:** build a working vertical-video MVP before expanding.

## Planned MVP

1. Create a reusable PS2-style scene and character.
2. Animate scenes from a simple, documented project format.
3. Add narration and automatically timed subtitles.
4. Validate subtitle timing, readability, and safe-area placement.
5. Render a vertical 9:16 MP4.

## Planned technology direction

The initial implementation will evaluate TypeScript/Node.js, a browser-based composition layer, Three.js for 3D scenes, and FFmpeg for final media processing. Exact dependencies will be confirmed during the first implementation milestone.

## Documentation

- [Engine specification](docs/ENGINE_SPEC.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](ROADMAP.md)
- [AI contributor instructions](AGENTS.md)

## Status

**Phase 0 — project foundation.** No production engine has been implemented yet.
