# StockFlow Inventory & Order Management System

StockFlow is a simplified production-ready full-stack system for managing products, customers, orders, and inventory. It uses FastAPI, React, PostgreSQL, Docker, and Docker Compose.

## Live Demo

- **Frontend (Netlify):** https://eloquent-souffle-40db3c.netlify.app
- **Backend API (Render):** https://stockflow-api-78pn.onrender.com
- **API docs (Swagger):** https://stockflow-api-78pn.onrender.com/docs
- **Health check:** https://stockflow-api-78pn.onrender.com/health
- **Docker Hub image:** https://hub.docker.com/r/imsachinshah/stockflow-api

> Note: the Render free tier sleeps after inactivity, so the first request may take ~30–50s to wake the backend.

## Features

- Product CRUD with unique SKU validation and non-negative stock
- Customer management with unique email validation
- Multi-product order creation with server-calculated totals
- Transactional stock checks and automatic inventory reduction
- Order cancellation with inventory restoration
- Responsive dashboard with low-stock visibility
- FastAPI validation, clear errors, and appropriate HTTP status codes
- Production containers with non-root backend user and PostgreSQL persistence

## Project Structure

```text
backend/       FastAPI API, SQLAlchemy models, and tests
frontend/      React/Vite application and Nginx production image
docker-compose.yml
render.yaml    Render backend/database blueprint
```

## Run With Docker Compose

```bash
cp .env.example .env
# Change POSTGRES_PASSWORD and keep DATABASE_URL in sync.
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API docs: http://localhost:8000/docs

## Local Development

Backend:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt
uvicorn app.main:app --reload
```

Frontend:

```bash
cd frontend
npm install
VITE_API_URL=http://localhost:8000 npm run dev
```

## Tests

```bash
cd backend
pytest
```

## Deployment

### Backend and PostgreSQL on Render

1. Push this directory to GitHub.
2. In Render, create a Blueprint and select the repository. Render reads `render.yaml`.
3. Set `FRONTEND_URL` to the Netlify frontend origin **exactly**, no trailing slash:
   `https://eloquent-souffle-40db3c.netlify.app`
   (the backend CORS allow-list uses this value — a missing or mismatched origin causes browser CORS errors).
4. Confirm `/health` and `/docs` are publicly accessible.

Render supplies a PostgreSQL URL beginning with `postgresql://`. The backend normalizes it to the psycopg 3 driver URL automatically. Hosting free tiers and availability can change, so confirm the current plan before submission.

### Frontend on Netlify

1. Create a new Netlify site from the same GitHub repository.
2. Set the base directory to `frontend`.
3. Set environment variable `VITE_API_URL` to the public Render API URL (build-time):
   `https://stockflow-api-78pn.onrender.com`
4. Deploy, then set Render's `FRONTEND_URL` to `https://eloquent-souffle-40db3c.netlify.app` and redeploy the backend.

### Backend Image on Docker Hub

```bash
docker build -t imsachinshah/stockflow-api:1.0.0 -t imsachinshah/stockflow-api:latest ./backend
docker login
docker push imsachinshah/stockflow-api:1.0.0
docker push imsachinshah/stockflow-api:latest
```

## Submission Checklist

- GitHub repository: `https://github.com/imsachinshah/inventory-order-system-ethara-ai-assessment`
- Docker Hub backend image: `https://hub.docker.com/r/imsachinshah/stockflow-api`
- Live frontend URL: `https://eloquent-souffle-40db3c.netlify.app`
- Live backend API URL: `https://stockflow-api-78pn.onrender.com`


