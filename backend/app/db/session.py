import ssl
import uuid
from collections.abc import AsyncGenerator
from contextlib import asynccontextmanager
from pathlib import Path

import jwt
from fastapi import Request
from sqlalchemy import text
from sqlalchemy.engine import URL
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from app.core.config import settings
from app.core.tenancy import TenantContext, TenantContextVar


def _url(driver: str, user: str, password: str) -> URL:
    return URL.create(
        driver,
        username=user,
        password=password,
        host=settings.db_host,
        port=settings.db_port,
        database=settings.db_name,
    )


def _ssl_context() -> ssl.SSLContext:
    ca_file = Path(settings.db_ssl_ca_file)
    if not ca_file.is_file():
        raise RuntimeError(f"RDS CA certificate not found: {ca_file}")
    return ssl.create_default_context(cafile=str(ca_file))


engine = create_async_engine(
    _url(
        "postgresql+asyncpg",
        settings.db_app_user,
        settings.db_app_password.get_secret_value(),
    ),
    connect_args={"ssl": _ssl_context()},
    pool_size=5,
    max_overflow=5,
    pool_pre_ping=True,
)
SessionLocal = async_sessionmaker(engine, expire_on_commit=False)
AsyncSessionLocal = SessionLocal


@asynccontextmanager
async def tenant_session(tenant_id: uuid.UUID):
    async with SessionLocal() as session:
        await session.execute(
            text("SELECT set_config('app.tenant_id', :t, true)"),
            {"t": str(tenant_id)},
        )
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise


async def assert_rls_enforced() -> None:
    async with engine.connect() as conn:
        row = (
            await conn.execute(
                text(
                    "SELECT rolsuper, rolbypassrls "
                    "FROM pg_roles WHERE rolname = current_user"
                )
            )
        ).one()
    if row.rolsuper or row.rolbypassrls:
        raise RuntimeError(
            "App DB role bypasses RLS. Connect as secureli_app, not an admin role."
        )


async def get_db(request: Request) -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        authorization = request.headers.get("authorization", "")
        if authorization.startswith("Bearer "):
            try:
                payload = jwt.decode(
                    authorization.removeprefix("Bearer "),
                    settings.jwt_secret.get_secret_value(),
                    algorithms=["HS256"],
                )
                tenant_id = str(payload["tenant_id"])
                TenantContextVar.set(TenantContext(tenant_id=tenant_id, user_id=str(payload["sub"]), role=str(payload["role"])))
                await session.execute(
                    text("SELECT set_config('app.tenant_id', :tenant_id, true)"),
                    {"tenant_id": tenant_id},
                )
            except (jwt.InvalidTokenError, KeyError):
                pass
        yield session
