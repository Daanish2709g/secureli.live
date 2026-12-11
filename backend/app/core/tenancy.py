from contextvars import ContextVar
from dataclasses import dataclass

TenantContextVar = ContextVar["TenantContext | None"]("tenant_context", default=None)


@dataclass(frozen=True)
class TenantContext:
    tenant_id: str
    user_id: str
    role: str
