from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
import jwt

from app.core.config import get_settings
from app.core.tenancy import TenantContext, TenantContextVar

bearer = HTTPBearer(auto_error=False)


def get_tenant_context(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer),
) -> TenantContext:
    if credentials is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing credentials")

    settings = get_settings()
    try:
        payload = jwt.decode(credentials.credentials, settings.jwt_secret, algorithms=[settings.jwt_algorithm])
        context = TenantContext(
            tenant_id=str(payload["tenant_id"]),
            user_id=str(payload["sub"]),
            role=str(payload["role"]),
        )
    except (jwt.InvalidTokenError, KeyError):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired token")

    TenantContextVar.set(context)
    return context


def require_roles(*roles: str):
    def guard(context: TenantContext = Depends(get_tenant_context)) -> TenantContext:
        if context.role not in roles:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Insufficient permissions")
        return context

    return guard
