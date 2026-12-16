# Aditya Manoj Ranganekar — Engineering Portfolio

Static-first engineering portfolio built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion (`motion/react`), paired with a single Vercel serverless endpoint (`/api/twin`) and a deterministic client-side dossier fallback.

## Architecture Overview

- **Frontend (`src/`):** Editorial showcase with zero-flash dark/light theme initialization (`index.html`), shared-element `layoutId` project dossiers (`DossierModal`), interactive 6-node LangGraph DAG inspector (`CareerTwinDag`), interactive Credit Risk HITL microservice simulation (`CreditBridgeDiagram`), `youtube-nocookie.com` walkthrough theater (`VideoTheaterModal`), MLOps pipeline cards (`PipelinesSection`), upstream open-source ledger (`OpenSourceLedger`), proof-linked capability matrix (`ProofStackMatrix`), and `Ask my Twin` (`⌘K` / `Ctrl+K`) command drawer (`CommandTwinDrawer`).
- **Serverless Twin Endpoint (`api/twin.ts`):** `POST /api/twin` streams responses from Gemini Flash (`gemini-2.5-flash`) via Server-Sent Events (`text/event-stream`), enforcing `300`-character prompt limits, `12`-request/10-minute per-IP rate limiting, `405` on non-`POST` requests, `400` on invalid JSON, and `503` when `GEMINI_API_KEY` is unset.
- **Deterministic Fallback (`src/hooks/useTwinChat.ts` & `src/data/portfolio.ts`):** When `/api/twin` is unavailable (such as during static `npm run dev` / `npm run preview`, offline sessions, or rate limits), the client automatically switches to `Local Dossier Mode` and answers from grounded portfolio records with interactive UI action chips.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the static frontend dev server (uses `Local Dossier Mode` for `Ask my Twin` since Vite alone does not execute Vercel serverless functions):
   ```bash
   npm run dev
   ```

3. Run with the `/api/twin` serverless endpoint locally using Vercel CLI:
   ```bash
   cp .env.example .env
   # Add your Gemini API key to .env (GEMINI_API_KEY=...)
   npx vercel dev
   ```

4. Build and typecheck for production:
   ```bash
   npm run build
   npm run preview
   ```

## Environment Variables

| Variable | Scope | Required | Description |
| :--- | :--- | :--- | :--- |
| `GEMINI_API_KEY` | Server-only (`api/twin.ts`) | Optional (recommended for live Twin streaming) | Google Gemini API key read from `process.env.GEMINI_API_KEY`. Never prefix with `VITE_`. If omitted, `/api/twin` returns `503` and the UI falls back cleanly to `Local Dossier Mode`. |

## Deployment (Vercel)

`vercel.json` configures the SPA rewrite (`/((?!api/).*)` -> `/index.html`) and response security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`).

1. Push this repository to GitHub (ensure `public/Aditya_Manoj_Ranganekar_CV.pdf` is present if you want the `Download CV` links to serve your PDF).
2. Import the repository in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. Add `GEMINI_API_KEY` under **Project Settings -> Environment Variables** (Production / Preview).
4. Deploy.
