import uuid

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.dependencies import get_tenant_context
from app.core.tenancy import TenantContext
from app.db.models import Connector, ConnectorStatus
from app.db.session import get_db
from app.schemas.models import ConnectorCreate, ConnectorRead

router = APIRouter(prefix="/connectors", tags=["connectors"])


@router.get("", response_model=list[ConnectorRead])
async def list_connectors(db: AsyncSession = Depends(get_db), context: TenantContext = Depends(get_tenant_context)):
    tenant_id = uuid.UUID(context.tenant_id)
    result = await db.execute(select(Connector).where(Connector.tenant_id == tenant_id))
    return result.scalars().all()


@router.post("", response_model=ConnectorRead, status_code=201)
async def create_connector(payload: ConnectorCreate, db: AsyncSession = Depends(get_db), context: TenantContext = Depends(get_tenant_context)):
    if payload.provider not in {"google_drive", "s3", "slack", "github"}:
        raise HTTPException(400, "Unsupported connector provider")
    connector = Connector(
        tenant_id=uuid.UUID(context.tenant_id),
        provider=payload.provider,
        display_name=payload.display_name,
        status=ConnectorStatus.disconnected,
        config={},
    )
    db.add(connector)
    await db.commit()
    await db.refresh(connector)
    return connector


@router.delete("/{connector_id}", status_code=204)
async def delete_connector(connector_id: uuid.UUID, db: AsyncSession = Depends(get_db), context: TenantContext = Depends(get_tenant_context)):
    connector = await db.scalar(select(Connector).where(Connector.id == connector_id, Connector.tenant_id == uuid.UUID(context.tenant_id)))
    if connector is None:
        raise HTTPException(404, "Connector not found")
    await db.delete(connector)
    await db.commit()
