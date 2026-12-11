import psycopg

from app.core.config import settings


with psycopg.connect(
    host=settings.db_host,
    port=settings.db_port,
    dbname=settings.db_name,
    user=settings.db_admin_user,
    password=settings.db_admin_password.get_secret_value(),
    sslmode="verify-full",
    sslrootcert=settings.db_ssl_ca_file,
) as conn:
    with conn.cursor() as cur:
        cur.execute(
            """
            SELECT relname, relrowsecurity, relforcerowsecurity
            FROM pg_class
            WHERE relnamespace = 'public'::regnamespace
              AND relkind = 'r'
            ORDER BY relname
            """
        )
        for row in cur.fetchall():
            print(row)
