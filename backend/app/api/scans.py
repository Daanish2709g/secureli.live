import uuid
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.dependencies import get_tenant_context
from app.core.tenancy import TenantContext
from app.db.models import Connector, Scan
from app.db.session import get_db
from app.schemas.models import ScanCreate, ScanRead

router = APIRouter(prefix="/scans", tags=["scans"])


@router.get("", response_model=list[ScanRead])
async def list_scans(db: AsyncSession = Depends(get_db), context: TenantContext = Depends(get_tenant_context)):
    result = await db.execute(select(Scan).where(Scan.tenant_id == uuid.UUID(context.tenant_id)).order_by(Scan.started_at.desc()))
    return result.scalars().all()


@router.post("", response_model=ScanRead, status_code=202)
async def create_scan(payload: ScanCreate, db: AsyncSession = Depends(get_db), context: TenantContext = Depends(get_tenant_context)):
    tenant_id = uuid.UUID(context.tenant_id)
    connector = await db.scalar(select(Connector).where(Connector.id == payload.connector_id, Connector.tenant_id == tenant_id))
    if connector is None:
        raise HTTPException(404, "Connector not found")

    scan = Scan(tenant_id=tenant_id, connector_id=connector.id, status="queued", stats={})
    db.add(scan)
    await db.commit()
    await db.refresh(scan)

    # The enqueue adapter is implemented in app.jobs.queue. It uses Procrastinate in
    # production and remains import-safe for local SQLite/test configurations.
    from app.jobs.queue import enqueue_scan_connector
    await enqueue_scan_connector(str(scan.id), str(tenant_id), str(connector.id))
    return scan


@router.post("/{scan_id}/rescan", response_model=ScanRead, status_code=202)
async def rescan(scan_id: uuid.UUID, db: AsyncSession = Depends(get_db), context: TenantContext = Depends(get_tenant_context)):
    scan = await db.scalar(select(Scan).where(Scan.id == scan_id, Scan.tenant_id == uuid.UUID(context.tenant_id)))
    if scan is None:
        raise HTTPException(404, "Scan not found")
    scan.status = "queued"
    scan.error = None
    scan.started_at = None
    scan.completed_at = None
    await db.commit()
    await db.refresh(scan)

    from app.jobs.queue import enqueue_rescan_changed
    await enqueue_rescan_changed(str(scan.id), str(scan.tenant_id), str(scan.connector_id))
    return scan
