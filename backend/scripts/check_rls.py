import asyncio
import uuid

from sqlalchemy import text

from app.db.session import SessionLocal, engine, tenant_session


async def main() -> None:
    a, b = uuid.uuid4(), uuid.uuid4()

    for tenant_id in (a, b):
        async with tenant_session(tenant_id) as session:
            await session.execute(
                text(
                    "INSERT INTO organizations "
                    "(id, tenant_id, name, slug, created_at) "
                    "VALUES (:id, :tenant_id, 'rls-test', :slug, now())"
                ),
                {
                    "id": tenant_id,
                    "tenant_id": tenant_id,
                    "slug": f"rls-test-{tenant_id}",
                },
            )
            await session.execute(
                text(
                    "INSERT INTO connectors "
                    "(id, tenant_id, provider, display_name, status, config, created_at) "
                    "VALUES (:id, :tenant_id, 'google_drive', 'rls-test', 'connected', '{}'::jsonb, now())"
                ),
                {"id": uuid.uuid4(), "tenant_id": tenant_id},
            )

    async def count(tenant_id: uuid.UUID) -> int:
        async with tenant_session(tenant_id) as session:
            return int(
                (
                    await session.execute(
                        text("SELECT count(*) FROM connectors")
                    )
                ).scalar_one()
            )

    print("tenant A sees:", await count(a), "(expect 1)")
    print("tenant B sees:", await count(b), "(expect 1)")

    async with SessionLocal() as session:
        no_tenant_count = int(
            (
                await session.execute(
                    text("SELECT count(*) FROM connectors")
                )
            ).scalar_one()
        )
    print("no tenant sees:", no_tenant_count, "(expect 0)")

    for tenant_id in (a, b):
        async with tenant_session(tenant_id) as session:
            await session.execute(
                text("DELETE FROM connectors WHERE tenant_id = :tenant_id"),
                {"tenant_id": tenant_id},
            )
            await session.execute(
                text("DELETE FROM organizations WHERE tenant_id = :tenant_id"),
                {"tenant_id": tenant_id},
            )

    await engine.dispose()


asyncio.run(main())
