"""add auth and audit columns

Revision ID: 0002_auth_audit
Revises: 0001_initial_secureli
Create Date: 2026-12-11
"""

from alembic import op

revision = "0002_auth_audit"
down_revision = "0001_initial_secureli"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.execute(
        "ALTER TABLE organizations "
        "ADD COLUMN IF NOT EXISTS region text NOT NULL DEFAULT 'ap-south-1'"
    )
    op.execute("ALTER TABLE users ADD COLUMN IF NOT EXISTS name text")
    op.execute(
        "ALTER TABLE users "
        "ADD COLUMN IF NOT EXISTS role text NOT NULL DEFAULT 'admin'"
    )
    op.execute("UPDATE users SET name = email WHERE name IS NULL")
    op.execute("ALTER TABLE users ALTER COLUMN name SET NOT NULL")

    op.execute(
        """
        CREATE TABLE IF NOT EXISTS audit_log (
          id bigserial PRIMARY KEY,
          tenant_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
          user_id uuid REFERENCES users(id) ON DELETE SET NULL,
          action text NOT NULL,
          target text,
          meta jsonb NOT NULL DEFAULT '{}'::jsonb,
          created_at timestamptz NOT NULL DEFAULT now()
        )
        """
    )
    op.execute("CREATE INDEX IF NOT EXISTS audit_log_tenant_created_idx ON audit_log(tenant_id, created_at DESC)")
    op.execute("ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY")
    op.execute("ALTER TABLE audit_log FORCE ROW LEVEL SECURITY")
    op.execute(
        "DROP POLICY IF EXISTS tenant_isolation_audit_log ON audit_log"
    )
    op.execute(
        "CREATE POLICY tenant_isolation_audit_log ON audit_log "
        "USING (tenant_id::text = current_setting('app.tenant_id', true)) "
        "WITH CHECK (tenant_id::text = current_setting('app.tenant_id', true))"
    )


def downgrade() -> None:
    op.execute("DROP TABLE IF EXISTS audit_log CASCADE")
    op.execute("ALTER TABLE users DROP COLUMN IF EXISTS role")
    op.execute("ALTER TABLE users DROP COLUMN IF EXISTS name")
    op.execute("ALTER TABLE organizations DROP COLUMN IF EXISTS region")
