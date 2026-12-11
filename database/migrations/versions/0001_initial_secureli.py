"""initial secureli schema

Revision ID: 0001_initial_secureli
Revises:
Create Date: 2026-12-10
"""

from alembic import op

revision = "0001_initial_secureli"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    from app.db.base import Base
    from app.db import models  # noqa: F401

    bind = op.get_bind()
    Base.metadata.create_all(bind)

    tenant_tables = (
        "organizations",
        "memberships",
        "connectors",
        "assets",
        "findings",
        "scans",
    )
    for table in tenant_tables:
        op.execute(f"ALTER TABLE {table} ENABLE ROW LEVEL SECURITY")
        op.execute(f"ALTER TABLE {table} FORCE ROW LEVEL SECURITY")
        op.execute(
            f"CREATE POLICY tenant_isolation_{table} ON {table} "
            "USING (tenant_id::text = current_setting('app.tenant_id', true)) "
            "WITH CHECK (tenant_id::text = current_setting('app.tenant_id', true))"
        )


def downgrade() -> None:
    for table in (
        "organizations",
        "memberships",
        "connectors",
        "assets",
        "findings",
        "scans",
    ):
        op.execute(f"DROP POLICY IF EXISTS tenant_isolation_{table} ON {table}")
        op.execute(f"ALTER TABLE {table} DISABLE ROW LEVEL SECURITY")

    from app.db.base import Base
    Base.metadata.drop_all(op.get_bind())
