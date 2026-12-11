from fastapi import APIRouter, Depends

from app.core.dependencies import require_roles
from app.core.tenancy import TenantContext

router = APIRouter(prefix="/admin", tags=["admin"])


@router.get("/audit")
async def audit_log(context: TenantContext = Depends(require_roles("admin", "auditor"))):
    return {"tenant_id": context.tenant_id, "events": []}


@router.get("/members")
async def members(context: TenantContext = Depends(require_roles("admin"))):
    return {"tenant_id": context.tenant_id, "members": []}
