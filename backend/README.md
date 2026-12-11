# Secureli FastAPI Backend

## Run locally

1. Start PostgreSQL 16 with pgvector:

```powershell
docker compose -f ../database/docker-compose.yml up -d
```

2. Install dependencies and start the API:

```powershell
python -m pip install -e ".[dev]"
Copy-Item .env.example .env
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

3. Open the API docs at `http://localhost:8000/docs`.

## Database migrations

```powershell
alembic -c ../database/alembic.ini revision --autogenerate -m "initial schema"
alembic -c ../database/alembic.ini upgrade head
```

The API currently exposes auth, connectors, scans, assets, findings, dashboard, and admin routes under `/api/v1`.

## Security model

- JWT access tokens carry `tenant_id`, `user_id`, and `role`.
- Every tenant-owned model includes `tenant_id` and queries enforce it.
- Connector credentials must be encrypted before persistence.
- PostgreSQL RLS should be enabled on tenant-owned tables in production migrations.
- The in-process queue is suitable for local development. Replace or run it with a Procrastinate worker backed by PostgreSQL in production.
