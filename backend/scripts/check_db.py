import asyncio

from sqlalchemy import text

from app.db.session import assert_rls_enforced, engine


async def main() -> None:
    async with engine.connect() as conn:
        print(
            "connected as:",
            (
                await conn.execute(text("SELECT current_user"))
            ).scalar(),
        )
        print(
            "postgres:",
            (
                await conn.execute(text("SHOW server_version"))
            ).scalar(),
        )
        ext = (
            await conn.execute(text("SELECT extname FROM pg_extension"))
        ).scalars().all()
        print("extensions:", ext)

    await assert_rls_enforced()
    print("RLS guard: OK (role cannot bypass row-level security)")
    await engine.dispose()


asyncio.run(main())
