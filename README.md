# 🎨 ColorBurst Studio

A magical interactive SVG coloring app built with Next.js 14 (App Router).

## Features
- 6 hand-crafted SVG coloring pages (Butterfly, Cozy House, Happy Fish, Space Rocket, Sunflower, Baby Dino)
- 42-colour palette with pastel, bright, standard and dark shades
- Click any region to fill it instantly with a satisfying pop sound
- Undo / Redo history
- Zoom in/out (50% – 300%)
- Reset to blank canvas
- Save your artwork as a PNG download (800×800)
- Dark mode toggle
- Fully responsive — desktop sidebar + mobile bottom palette

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

### Option A — Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option B — GitHub → Vercel dashboard
1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Leave all defaults — Vercel auto-detects Next.js.
4. Click **Deploy**.

No environment variables required.

## Project Structure

```
colorburst/
├── app/
│   ├── layout.jsx        # Root layout + font imports + metadata
│   ├── page.jsx          # Server entry point
│   ├── ColoringApp.jsx   # Full client component ("use client")
│   └── globals.css       # Minimal CSS reset
├── public/
│   └── favicon.svg
├── next.config.js
└── package.json
```
