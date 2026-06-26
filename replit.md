# Toneflow

An app designed to help autistic people navigate social communication — understand message tone, practice real conversations, and feel more confident in social situations.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/toneflow run dev` — run the frontend (port 25639)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- Required env: `GROQ_API_KEY` — Groq AI API key (get free at https://console.groq.com)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite (Tailwind v4, wouter routing)
- API: Express 5 + Groq SDK
- No database (stateless AI responses)

## Where things live

- `artifacts/toneflow/src/pages/` — page components (home, tone, practice, chat)
- `artifacts/toneflow/src/App.tsx` — routing
- `artifacts/api-server/src/routes/tone.ts` — tone analysis endpoint
- `artifacts/api-server/src/routes/practice.ts` — conversation practice endpoint

## Architecture decisions

- No database needed — all AI interactions are stateless (Groq API handles context per request)
- API routes proxy Groq calls server-side to keep the API key secret
- Wouter used for client-side routing (already in scaffold, lightweight)
- Next.js API routes converted 1:1 to Express routes

## Product

- **Check a Message** (`/tone`) — paste any message, get tone label + literal meaning + nuances
- **Practice a Conversation** (`/practice`) — pick a scenario, chat with AI playing the other person, get gentle feedback notes
- **Help & FAQ** (`/chat`) — static FAQ page about the app

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- `GROQ_API_KEY` must be set as a Replit Secret or the API routes return 500
- Replit apps run via workflows, not root-level `pnpm dev`

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
