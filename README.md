# Span Showdown — Explainer Video (Remotion)

4 minute 30 second (`270s` / `8100 frames` @ `30 fps`, `1920x1080`) animated explainer for **Span Showdown**, built with Remotion, React, and TypeScript.

## Setup

```bash
npm install
```

## Commands

- **Preview in Remotion Studio:**
  ```bash
  npm run dev
  ```
- **Full 1080p MP4 render (`1920x1080`, 30 fps):**
  ```bash
  npx remotion render src/index.ts SpanShowdownExplainer out/span-showdown.mp4
  ```
- **Faster 720p draft render (`1280x720`, 30 fps):**
  ```bash
  npx remotion render src/index.ts SpanShowdownExplainer out/span-showdown-draft.mp4 --scale=0.667
  ```
- **Typecheck & tests:**
  ```bash
  npx tsc --noEmit
  npm test
  ```

## Configuration & Gameplay Video

- Edit all timings, vectors, scalars, colors, and captions in `src/config.ts`.
- To include a real gameplay recording in Scene 10, save it at `public/gameplay.mp4` and set `useRecordedGameplay: true` in `src/config.ts`.
- Narration script with timecodes and word counts is in `voiceover-script.md`.
