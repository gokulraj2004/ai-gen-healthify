# Healthify

A production-ready full-stack web application scaffold built with React (TypeScript) + FastAPI (Python) + PostgreSQL 15.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, TailwindCSS, React Router v6, TanStack React Query
- **Backend:** FastAPI, SQLAlchemy 2.0 (async), Pydantic v2, Alembic
- **Database:** PostgreSQL 15
- **Auth:** JWT (access + refresh tokens), bcrypt password hashing
- **Infrastructure:** Docker, Docker Compose, GitHub Actions CI/CD

## Prerequisites

- Docker & Docker Compose (recommended)
- OR: Node.js 20+, Python 3.11+, PostgreSQL 15

## Quick Start

```bash
# 1. Clone the repository
git clone <your-repo-url> healthify
cd healthify

# 2. Copy environment variables
cp .env.example .env

# 3. Start all services
docker-compose up --build

# 4. Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs (Swagger): http://localhost:8000/docs
```

## Environment Variables

See `.env.example` for all required environment variables with descriptions.

## API Documentation

Once the backend is running, visit:
- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

## Project Structure

```
healthify/
├── frontend/          # React TypeScript SPA
│   ├── src/
│   │   ├── api/       # API client and endpoint functions
│   │   ├── components/# Reusable UI and feature components
│   │   ├── context/   # React context providers
│   │   ├── hooks/     # Custom React hooks
│   │   ├── pages/     # Page-level components
│   │   ├── router/    # Route definitions
│   │   ├── types/     # TypeScript interfaces
│   │   └── utils/     # Utility functions
│   └── ...
├── backend/           # FastAPI Python API
│   ├── app/
│   │   ├── api/       # Route handlers
│   │   ├── core/      # Security, exceptions, pagination
│   │   ├── models/    # SQLAlchemy models
│   │   ├── schemas/   # Pydantic schemas
│   │   ├── services/  # Business logic
│   │   └── middleware/ # CORS and other middleware
│   ├── alembic/       # Database migrations
│   └── tests/         # Pytest test suite
└── docker-compose.yml
```

## Development (Without Docker)

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # or .venv\Scripts\activate on Windows
pip install -r requirements.txt -r requirements-dev.txt

# Run migrations
alembic upgrade head

# Start dev server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Testing

### Backend Tests

```bash
cd backend
pytest tests/ -v
```

### Frontend Tests

```bash
cd frontend
npx vitest run
```

## Deployment

The project includes a GitHub Actions CI/CD pipeline (`.github/workflows/ci-cd.yml`) that:

1. Lints and tests both frontend and backend on every push/PR
2. Builds and pushes Docker images to GitHub Container Registry on `main` branch
3. Can be extended with a deploy step for your infrastructure

## Customization

This scaffold includes **example entities** (Item, Tag) to demonstrate patterns. To build your own application:

1. Delete `backend/app/models/examples.py`, `backend/app/schemas/examples.py`, `backend/app/services/example_service.py`, `backend/app/api/v1/examples.py`
2. Delete `frontend/src/components/examples/`, `frontend/src/pages/ItemsPage.tsx`, `frontend/src/pages/ItemDetailPage.tsx`, `frontend/src/api/items.ts`, `frontend/src/hooks/useItems.ts`, `frontend/src/types/examples.ts`
3. Create your own domain models, schemas, services, and components following the same patterns

## License

MIT