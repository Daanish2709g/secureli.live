import psycopg
from psycopg import sql

from app.core.config import settings


def _require_master_credentials() -> tuple[str, str]:
    if not settings.db_master_user or settings.db_master_password is None:
        raise RuntimeError(
            "DB_MASTER_USER and DB_MASTER_PASSWORD must be set in backend/.env"
        )
    return (
        settings.db_master_user,
        settings.db_master_password.get_secret_value(),
    )


def main() -> None:
    master_user, master_password = _require_master_credentials()

    with psycopg.connect(
        host=settings.db_host,
        port=settings.db_port,
        dbname="postgres",
        user=master_user,
        password=master_password,
        sslmode="verify-full",
        sslrootcert=settings.db_ssl_ca_file,
        autocommit=True,
    ) as conn:
        with conn.cursor() as cur:
            cur.execute(
                "SELECT 1 FROM pg_database WHERE datname = %s",
                (settings.db_name,),
            )
            if cur.fetchone() is None:
                cur.execute(
                    sql.SQL("CREATE DATABASE {}").format(
                        sql.Identifier(settings.db_name)
                    )
                )
                print(f"Created database: {settings.db_name}")

            for role_name, password in (
                (settings.db_app_user, settings.db_app_password.get_secret_value()),
                (
                    settings.db_admin_user,
                    settings.db_admin_password.get_secret_value(),
                ),
            ):
                cur.execute(
                    "SELECT 1 FROM pg_roles WHERE rolname = %s",
                    (role_name,),
                )
                role_exists = cur.fetchone() is not None

                if role_exists:
                    cur.execute(
                        sql.SQL(
                            "ALTER ROLE {} WITH LOGIN PASSWORD {}"
                        ).format(
                            sql.Identifier(role_name),
                            sql.Literal(password),
                        )
                    )
                else:
                    cur.execute(
                        sql.SQL(
                            "CREATE ROLE {} WITH LOGIN INHERIT NOSUPERUSER "
                            "NOCREATEDB NOCREATEROLE NOREPLICATION "
                            "NOBYPASSRLS PASSWORD {}"
                        ).format(
                            sql.Identifier(role_name),
                            sql.Literal(password),
                        )
                    )

            cur.execute(
                sql.SQL("GRANT CONNECT ON DATABASE {} TO {}, {}").format(
                    sql.Identifier(settings.db_name),
                    sql.Identifier(settings.db_app_user),
                    sql.Identifier(settings.db_admin_user),
                )
            )
            cur.execute(
                sql.SQL("GRANT USAGE ON SCHEMA public TO {}").format(
                    sql.Identifier(settings.db_app_user)
                )
            )
            cur.execute(
                sql.SQL("GRANT ALL ON SCHEMA public TO {}").format(
                    sql.Identifier(settings.db_admin_user)
                )
            )

    with psycopg.connect(
        host=settings.db_host,
        port=settings.db_port,
        dbname=settings.db_name,
        user=master_user,
        password=master_password,
        sslmode="verify-full",
        sslrootcert=settings.db_ssl_ca_file,
        autocommit=True,
    ) as conn:
        with conn.cursor() as cur:
            cur.execute("CREATE EXTENSION IF NOT EXISTS vector")
            cur.execute(
                sql.SQL("GRANT USAGE ON SCHEMA public TO {}").format(
                    sql.Identifier(settings.db_app_user)
                )
            )
            cur.execute(
                sql.SQL("GRANT ALL ON SCHEMA public TO {}").format(
                    sql.Identifier(settings.db_admin_user)
                )
            )

    with psycopg.connect(
        host=settings.db_host,
        port=settings.db_port,
        dbname=settings.db_name,
        user=settings.db_admin_user,
        password=settings.db_admin_password.get_secret_value(),
        sslmode="verify-full",
        sslrootcert=settings.db_ssl_ca_file,
        autocommit=True,
    ) as conn:
        with conn.cursor() as cur:
            cur.execute(
                sql.SQL(
                    "ALTER DEFAULT PRIVILEGES IN SCHEMA public "
                    "GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO {}"
                ).format(sql.Identifier(settings.db_app_user))
            )
            cur.execute(
                sql.SQL(
                    "ALTER DEFAULT PRIVILEGES IN SCHEMA public "
                    "GRANT USAGE, SELECT ON SEQUENCES TO {}"
                ).format(sql.Identifier(settings.db_app_user))
            )
            cur.execute(
                sql.SQL(
                    "GRANT SELECT, INSERT, UPDATE, DELETE "
                    "ON ALL TABLES IN SCHEMA public TO {}"
                ).format(sql.Identifier(settings.db_app_user))
            )
            cur.execute(
                sql.SQL(
                    "GRANT USAGE, SELECT "
                    "ON ALL SEQUENCES IN SCHEMA public TO {}"
                ).format(sql.Identifier(settings.db_app_user))
            )

    print("Database roles configured: secureli_app, secureli_admin")


if __name__ == "__main__":
    main()
