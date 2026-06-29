---
name: Railway + Vercel deployment for this monorepo
description: Lessons learned deploying the pnpm monorepo (Express API on Railway, Vite frontend on Vercel)
---

## Railway (Express API)

- Railway auto-detects pnpm workspaces but runs `pnpm install --frozen-lockfile` which fails due to lockfile/overrides hash mismatch between pnpm versions.
- **Fix:** Set a Custom Build Command in Railway service Settings → Build: `pnpm install --no-frozen-lockfile && pnpm --filter @workspace/api-server build`
- Start command: `pnpm --filter @workspace/api-server run dev`
- Must add `GROQ_API_KEY` env var in Railway service Variables tab.
- Railway auto-sets `PORT` — no need to configure it.

## Vercel (Vite frontend)

- Root Directory: `artifacts/toneflow`
- Build Command: `vite build`
- Output Directory: `dist/public`
- Install Command override (Settings → General → Build & Dev Settings): `pnpm install --no-frozen-lockfile`
- Must add `VITE_API_URL` = `https://<railway-domain>` (no trailing slash) as a Production env var.
- `VITE_API_URL` is baked in at build time — adding/changing it requires a redeploy. Verify it took effect by checking the JS bundle hash changes between builds.

## Why lockfile keeps mismatching

Replit's pnpm-workspace.yaml has ~80 platform-specific overrides injected by Replit. The lockfile hash computed by pnpm v9 (Railway/Vercel) differs from pnpm v10 (Replit local). Solution: override install command on both platforms to skip frozen-lockfile check.
