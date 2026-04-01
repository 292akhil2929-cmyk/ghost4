# GhostGraph

GhostGraph is a deployable Next.js app for turning uploaded source material into AI-generated social packs, trendy short-form video blueprints, rendered vertical clips, and scheduled distribution.

## What It Does

- Accepts files or links from one upload flow
- Generates LinkedIn posts, X threads, hooks, captions, and YouTube metadata
- Creates render-ready short-form video blueprints
- Renders vertical `.webm` shorts directly in the browser
- Stores the working state locally so the app feels persistent between refreshes
- Schedules items into a timeline view
- Publishes rendered videos to YouTube when a valid upload token is configured

## AI And Publishing Modes

- Without `OPENAI_API_KEY`, GhostGraph runs in a fast fallback mode and still produces a full working pack plus renderable blueprints.
- With `OPENAI_API_KEY`, the `/api/process` and `/api/videos/generate` routes call OpenAI for richer extraction and better creative output.
- With `YOUTUBE_ACCESS_TOKEN` or a token pasted into Workspace settings, the `/api/youtube/publish` route can upload rendered clips to YouTube.

## Run Locally

```bash
npm install
npm run dev
```

## Environment

Copy `.env.example` to `.env.local` and fill in whichever integrations you want:

```bash
OPENAI_API_KEY=
OPENAI_TEXT_MODEL=gpt-5-mini
OPENAI_TRANSCRIBE_MODEL=gpt-4o-mini-transcribe
YOUTUBE_ACCESS_TOKEN=
```

## Deployment Notes

- Verified with a production build on Next.js `16.2.2`.
- The app works immediately in fallback mode even before API keys are added.
- For live AI extraction and live YouTube publishing, configure the server-side environment variables in your deployment platform.
