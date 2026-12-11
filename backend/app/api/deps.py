import uuid
from dataclasses import dataclass

import jwt
from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.core.security import decode_token

bearer = HTTPBearer(auto_error=False)


@dataclass
class CurrentUser:
    id: uuid.UUID
    tenant_id: uuid.UUID
    role: str


async def current_user(
    creds: HTTPAuthorizationCredentials | None = Depends(bearer),
) -> CurrentUser:
    if creds is None:
        raise HTTPException(401, "not authenticated")
    try:
        payload = decode_token(creds.credentials)
        tenant_id = payload.get("tid") or payload.get("tenant_id")
        return CurrentUser(
            uuid.UUID(payload["sub"]),
            uuid.UUID(tenant_id),
            payload["role"],
        )
    except (jwt.PyJWTError, KeyError, ValueError, TypeError):
        raise HTTPException(401, "invalid or expired token")


def require_admin(
    user: CurrentUser = Depends(current_user),
) -> CurrentUser:
    if user.role != "admin":
        raise HTTPException(403, "admin only")
    return user
