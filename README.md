# AI Media Studio — Demo

Live Remotion demo for an AI Media Studio SaaS: lyric videos, podcast audiograms, and training slide films.

This is a **browser preview**. Production rendering on Ubuntu VPS uses the same compositions with Remotion + FFmpeg.

## Deploy on Vercel

1. Import this GitHub repo in [Vercel](https://vercel.com/new)
2. Framework preset: **Vite**
3. Build command: `npm run build`
4. Output directory: `dist`
5. Deploy

SPA routes (`/studio`, `/studio/lyric`, etc.) are handled by `vercel.json`.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually [http://localhost:5173](http://localhost:5173)).

- Studio: `/studio`
- Lyric: `/studio/lyric`
- Podcast: `/studio/podcast`
- Slides: `/studio/slides`

Edit the LRC textarea on the lyric page to see karaoke timings update live.

## What’s included

- Lyric video generator with LRC parsing and karaoke word highlighting
- Hindi / Devanagari Unicode
- Podcast audiogram with captions and waveform
- Slide / training video with zoom-pan transitions
- 4 themes, intro/outro, watermark
- Responsive studio dashboard

## Stack

Vite · React · Remotion Player · Tailwind CSS · TypeScript
