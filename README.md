# TestServer

Minimal full-stack test app: React + Tailwind frontend, Node.js/Express + Supabase backend.

## Structure

- `frontend/` — Vite + React + Tailwind CSS v4. A single page with a counter and a button that pings the backend `/api/health`.
- `backend/` — Express API with a `/api/health` route and a `/api/items` CRUD route backed by Supabase. Runs standalone (Docker/any Node host) or as a Vercel serverless function via `api/index.js`.
- `docker-compose.yml` — runs the backend container locally.

## Local development

Frontend:

```bash
cd frontend
npm install
cp .env.example .env   # set VITE_API_URL if backend isn't on localhost:4000
npm run dev
```

Backend:

```bash
cd backend
npm install
cp .env.example .env   # add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY
npm run dev
```

Backend with Docker:

```bash
export SUPABASE_URL=...
export SUPABASE_SERVICE_ROLE_KEY=...
docker compose up --build
```

## Supabase setup

Run `backend/supabase/schema.sql` in the Supabase SQL editor to create the `items` table used by `/api/items`.

## Deploying to Vercel

Two separate Vercel projects, both pointed at this repo:

- **Frontend**: root directory `frontend`, framework preset Vite (uses `frontend/vercel.json`). Set `VITE_API_URL` to the deployed backend URL.
- **Backend**: root directory `backend` (uses `backend/vercel.json` + `backend/api/index.js` as the serverless entry point). Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` as environment variables.

The backend can alternatively be deployed anywhere that runs a Docker container, using `backend/Dockerfile`.
