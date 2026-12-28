# PS2 Studio Engine

An open, AI-platform-independent video production engine focused on the visual language of the PlayStation 2 era.

Create cinematic, low-poly scenes, animate reusable characters, add narration and **mandatory synchronized subtitles**, and render shareable videos.

## Project principles

- **PS2-inspired, not a PS2 emulator:** recreate the era's visual style with modern, portable rendering technology.
- **AI-platform independent:** Claude, ChatGPT, OpenCode, Gemini, and other assistants can work with the same project files and command-line interface.
- **Local-first:** the production pipeline should not require a paid AI API to render a video.
- **Modular:** scenes, characters, animation, audio, subtitles, and rendering remain separate components.
- **Small, testable releases:** build a working vertical-video MVP before expanding.

## Current implementation

The first implementation milestone includes:
- A versioned JSON project format.
- A Node.js command-line validator.
- Portrait output checks.
- Scene-duration checks.
- Mandatory subtitle and timestamp checks.
- A sample 9:16 project and automated validation tests.

## Run locally

Requires Node.js 20 or newer.

```bash
npm test
npm run validate
```

Or validate another project:

```bash
node src/cli.js validate path/to/project.json
```

## Roadmap

1. Create a reusable PS2-style scene and character.
2. Animate scenes from the project format.
3. Add narration and automatically timed subtitles.
4. Validate subtitle synchronization, readability, and safe-area placement.
5. Render a vertical 9:16 MP4.

## Technology direction

The core CLI currently uses Node.js built-ins only. The rendering stack will be selected after a small environment test; browser-based rendering, Three.js, and FFmpeg remain candidates rather than mandatory dependencies.

## Documentation

- [Engine specification](docs/ENGINE_SPEC.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](ROADMAP.md)
- [AI contributor instructions](AGENTS.md)

## Status

**Phase 1 — project format and validation implemented.** Rendering is not implemented yet.
