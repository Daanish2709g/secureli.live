import uuid

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.dependencies import get_tenant_context
from app.core.tenancy import TenantContext
from app.db.models import Asset
from app.db.session import get_db
from app.schemas.models import AssetRead

router = APIRouter(prefix="/assets", tags=["assets"])


@router.get("", response_model=list[AssetRead])
async def list_assets(db: AsyncSession = Depends(get_db), context: TenantContext = Depends(get_tenant_context)):
    result = await db.execute(select(Asset).where(Asset.tenant_id == uuid.UUID(context.tenant_id)))
    return result.scalars().all()


@router.get("/{asset_id}", response_model=AssetRead)
async def get_asset(asset_id: uuid.UUID, db: AsyncSession = Depends(get_db), context: TenantContext = Depends(get_tenant_context)):
    asset = await db.scalar(select(Asset).where(Asset.id == asset_id, Asset.tenant_id == uuid.UUID(context.tenant_id)))
    if asset is None:
        raise HTTPException(404, "Asset not found")
    return asset
