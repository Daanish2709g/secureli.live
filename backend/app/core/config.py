from functools import lru_cache

from pydantic import SecretStr, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_name: str = "Secureli API"
    environment: str = "development"
    api_prefix: str = "/api/v1"
    db_host: str
    db_port: int = 5432
    db_name: str = "secureli"
    db_ssl_ca_file: str = "global-bundle.pem"
    db_master_user: str = ""
    db_master_password: SecretStr | None = None
    db_app_user: str
    db_app_password: SecretStr
    db_admin_user: str
    db_admin_password: SecretStr
    jwt_secret: SecretStr
    jwt_expire_minutes: int = 720
    frontend_url: str = "http://localhost:3000"
    jwt_algorithm: str = "HS256"
    access_token_minutes: int = 30
    fernet_key: str = ""
    allowed_origins: str = "http://localhost:3000,http://localhost:3001"
    google_client_id: str = ""
    google_client_secret: str = ""
    google_redirect_uri: str = "http://localhost:8000/api/v1/connectors/google/callback"
    llm_api_key: str = ""

    @field_validator("jwt_secret")
    @classmethod
    def _long_secret(cls, v: SecretStr) -> SecretStr:
        if len(v.get_secret_value()) < 32:
            raise ValueError("JWT_SECRET must be at least 32 characters")
        return v

    @property
    def cors_origins(self) -> list[str]:
        origins = [
            origin.strip()
            for origin in self.allowed_origins.split(",")
            if origin.strip()
        ]
        if self.frontend_url not in origins:
            origins.append(self.frontend_url)
        return origins


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
