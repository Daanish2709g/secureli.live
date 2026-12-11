from logging.config import fileConfig
from pathlib import Path
import sys

from alembic import context
from sqlalchemy import create_engine
from sqlalchemy.engine import URL

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "backend"))
from app.core.config import settings
from app.db.base import Base
from app.db import models  # noqa: F401

config = context.config
if config.config_file_name:
    fileConfig(config.config_file_name)

target_metadata = Base.metadata


def build_url() -> URL:
    return URL.create(
        "postgresql+psycopg",
        username=settings.db_admin_user,
        password=settings.db_admin_password.get_secret_value(),
        host=settings.db_host,
        port=settings.db_port,
        database=settings.db_name,
    )


def run_migrations_offline() -> None:
    context.configure(
        url=build_url(),
        target_metadata=target_metadata,
        literal_binds=True,
    )
    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    ca_file = (
        Path(__file__).resolve().parents[2]
        / "backend"
        / settings.db_ssl_ca_file
    )
    connect_args = (
        {"sslmode": "verify-full", "sslrootcert": str(ca_file)}
        if settings.db_ssl_ca_file
        else {"sslmode": "require"}
    )
    engine = create_engine(build_url(), connect_args=connect_args)
    with engine.connect() as connection:
        context.configure(connection=connection, target_metadata=target_metadata)
        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
