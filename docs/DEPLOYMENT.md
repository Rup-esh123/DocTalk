# DocTalk — Deployment & Production Guide

## 1. Prerequisites
- Node.js >= 20.x
- pnpm >= 10.x
- PostgreSQL database instance (Supabase or self-hosted)

## 2. Environment Variables Setup
Copy `.env.example` to `.env` in root and configure:
- `DATABASE_URL` / `DIRECT_URL`
- `JWT_SECRET`
- `RAZORPAY_KEY_ID` & `RAZORPAY_KEY_SECRET`
- `SUPABASE_URL` & `SUPABASE_SERVICE_ROLE_KEY`

## 3. Local Development Commands
```bash
# Install workspace dependencies
pnpm install

# Run database migration / generate client
pnpm db:generate

# Run full development stack (Frontend & Backend in parallel)
pnpm dev

# Frontend alone: http://localhost:5173
pnpm dev:web

# Backend API alone: http://localhost:5000
pnpm dev:api

# Run automated tests
pnpm test

# Build production bundles
pnpm build
```

## 4. Production Hosting
- **Frontend (Web):** Vercel or Cloudflare Pages with build command `pnpm --filter @doctalk/web build` and output directory `apps/web/dist`.
- **Backend (API):** Render, Fly.io, or Railway with start command `node dist/server.js`.
- **Database & Storage:** Supabase PostgreSQL with private storage buckets for medical records and diagnostic reports.
