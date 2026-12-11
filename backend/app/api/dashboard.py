import uuid

from fastapi import APIRouter, Depends
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.dependencies import get_tenant_context
from app.core.tenancy import TenantContext
from app.db.models import Asset, Connector, Finding, Scan
from app.db.session import get_db

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


@router.get("/summary")
async def dashboard_summary(db: AsyncSession = Depends(get_db), context: TenantContext = Depends(get_tenant_context)):
    tenant_id = uuid.UUID(context.tenant_id)

    async def count(model):
        value = await db.scalar(select(func.count()).select_from(model).where(model.tenant_id == tenant_id))
        return value or 0

    open_findings = await db.scalar(
        select(func.count()).select_from(Finding).where(Finding.tenant_id == tenant_id, Finding.status == "open")
    )

    return {
        "assets": await count(Asset),
        "connectors": await count(Connector),
        "scans": await count(Scan),
        "open_findings": open_findings or 0,
    }
