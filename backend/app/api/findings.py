import uuid

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.dependencies import get_tenant_context
from app.core.tenancy import TenantContext
from app.db.models import Finding
from app.db.session import get_db
from app.schemas.models import FindingRead

router = APIRouter(prefix="/findings", tags=["findings"])


@router.get("", response_model=list[FindingRead])
async def list_findings(db: AsyncSession = Depends(get_db), context: TenantContext = Depends(get_tenant_context)):
    result = await db.execute(select(Finding).where(Finding.tenant_id == uuid.UUID(context.tenant_id)).order_by(Finding.created_at.desc()))
    return result.scalars().all()


@router.get("/{finding_id}", response_model=FindingRead)
async def get_finding(finding_id: uuid.UUID, db: AsyncSession = Depends(get_db), context: TenantContext = Depends(get_tenant_context)):
    finding = await db.scalar(select(Finding).where(Finding.id == finding_id, Finding.tenant_id == uuid.UUID(context.tenant_id)))
    if finding is None:
        raise HTTPException(404, "Finding not found")
    return finding


@router.post("/{finding_id}/resolve")
async def resolve_finding(finding_id: uuid.UUID, db: AsyncSession = Depends(get_db), context: TenantContext = Depends(get_tenant_context)):
    finding = await db.scalar(select(Finding).where(Finding.id == finding_id, Finding.tenant_id == uuid.UUID(context.tenant_id)))
    if finding is None:
        raise HTTPException(404, "Finding not found")
    finding.status = "resolved"
    await db.commit()
    return {"id": str(finding.id), "status": finding.status}
