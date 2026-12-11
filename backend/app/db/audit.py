import json

from sqlalchemy import text


async def audit(
    session,
    tenant_id,
    user_id,
    action: str,
    target: str | None = None,
    meta: dict | None = None,
) -> None:
    await session.execute(
        text(
            "INSERT INTO audit_log "
            "(tenant_id, user_id, action, target, meta) "
            "VALUES (:t, :u, :a, :g, CAST(:m AS jsonb))"
        ),
        {
            "t": tenant_id,
            "u": user_id,
            "a": action,
            "g": target,
            "m": json.dumps(meta or {}),
        },
    )
