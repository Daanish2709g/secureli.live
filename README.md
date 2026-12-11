# Secureli Monorepo

## Structure

- `frontend/` - React 19, TypeScript, Vite, and Tailwind UI
- `backend/` - FastAPI application, authentication, API routers, connectors, and pipeline workers
- `database/` - PostgreSQL/pgvector Docker setup and Alembic migrations
- `docs/` - Project documentation

## Run

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

### Backend

```powershell
cd backend
python -m pip install -e ".[dev]"
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Database

```powershell
docker compose -f database/docker-compose.yml up -d
python -m alembic -c database/alembic.ini upgrade head
```

API documentation: `http://localhost:8000/docs`
