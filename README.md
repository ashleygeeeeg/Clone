# Geeus AI (Clone)

Full-stack AI product: marketing site, JWT auth, builds and mock billing, dashboard, and **AI Partner in Crime** chat.

**Repository:** https://github.com/ashleygeeeeg/Clone  
**Live frontend:** https://clone-psi-ten.vercel.app

## Stack

| Layer | Tech |
|--------|------|
| Frontend | React 19, CRA + Craco, Tailwind, shadcn/Radix, React Router |
| Backend | FastAPI (`backend/server.py`), MongoDB |
| Infra | `docker-compose.yml` (API + Mongo) |

## Features

- Landing: showcase, features, stats (API + auto-seed, with local fallbacks)
- Waitlist (`POST /api/waitlist`)
- Auth: signup, login, `/api/auth/me`
- Builds: first free, then $10 mock pay + deploy
- Chat: `/api/chat` (OpenAI when `OPENAI_API_KEY` is set)
- Routes: `/`, `/auth`, `/dashboard`, `/chat`, `/admin/providers`

## Requirements

- Node.js 20+
- Yarn 1.22
- Python 3.11+
- MongoDB 7 (local install or Docker)

## Run locally (recommended)

Use two terminals. MongoDB must be running on `localhost:27017`.

### 1. Backend

```bash
cp .env.example .env
# optional: put a real key in .env as OPENAI_API_KEY=...
# optional: ADMIN_EMAILS=you@example.com

python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt

# start MongoDB first, then:
cd backend
uvicorn server:app --reload --host 0.0.0.0 --port 8000
```

The API should answer at http://localhost:8000/api/

If MongoDB is installed as a system service:

```bash
sudo systemctl start mongod
```

Or with Docker only for the database:

```bash
docker run -d --name clone-mongo -p 27017:27017 mongo:7
```

### 2. Frontend

```bash
cp frontend/.env.example frontend/.env.local
cd frontend
yarn install
yarn start
```

Open http://localhost:3000

`frontend/.env.local` should contain:

```
REACT_APP_BACKEND_URL=http://localhost:8000
```

If that variable is empty, the frontend calls same-origin `/api` and the dev server proxies those requests to port 8000.

### 3. Try the main flows

1. Open http://localhost:3000 — landing page
2. Click **Sign In** or **Continue with Email**
3. Create an account, then open the dashboard
4. Create the first (free) build and deploy it
5. Open **Partner in Crime** chat and send a message

Without `OPENAI_API_KEY`, chat still replies and explains that AI is not configured.

To use the admin page, set `ADMIN_EMAILS` to your signup email, restart the backend, then visit http://localhost:3000/admin/providers

## Run with Docker Compose (API + Mongo)

```bash
cp .env.example .env
docker compose up --build
```

Then start the frontend as in step 2 above.

## Environment variables

| Name | Where | Required | Purpose |
|------|--------|----------|---------|
| `MONGO_URL` | backend | no (defaults to `mongodb://localhost:27017`) | MongoDB connection |
| `DB_NAME` | backend | no (defaults to `maligeeai`) | Database name |
| `JWT_SECRET` | backend | recommended | Token signing secret |
| `OPENAI_API_KEY` | backend | no | Live AI chat replies |
| `OPENAI_MODEL` | backend | no | Defaults to `gpt-4o-mini` |
| `ADMIN_EMAILS` | backend | no | Admin access for `/admin/providers` |
| `CORS_ORIGINS` | backend | no | Allowed browser origins |
| `REACT_APP_BACKEND_URL` | frontend / Vercel | yes on Vercel | API origin, no `/api` suffix |

Never commit real secrets. Copy the `.env.example` files and fill them in locally or in the host dashboard.

## Deploy

The Vercel site is the **frontend only**. Login, dashboard, waitlist, and chat need a running API.

1. Deploy this repo to Vercel (root `vercel.json` builds `frontend/`).
2. Host the FastAPI backend somewhere with MongoDB (Docker Compose, Render, Railway, a VPS, etc.).
3. In Vercel project settings, set `REACT_APP_BACKEND_URL` to the public API origin, for example `https://your-api.example.com`.
4. On the backend, set `CORS_ORIGINS` to your Vercel URL, for example `https://clone-psi-ten.vercel.app`.
5. Redeploy the frontend after changing `REACT_APP_BACKEND_URL` (Create React App bakes it in at build time).

Until `REACT_APP_BACKEND_URL` is set, the live landing page can still render from built-in fallback content, but sign-in and chat cannot reach a server.

## AppCreator24 (appmaker24)

See [`docs/APPMAKER24.md`](./docs/APPMAKER24.md).

## API overview

See [`contracts.md`](./contracts.md) and `GET /api/integrations/appmaker24`.
