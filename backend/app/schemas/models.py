import uuid
from datetime import datetime

from pydantic import BaseModel, EmailStr, Field


class Message(BaseModel):
    message: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=12)
    organization_name: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class ConnectorCreate(BaseModel):
    provider: str
    display_name: str


class ConnectorRead(BaseModel):
    id: uuid.UUID
    provider: str
    display_name: str
    status: str
    last_sync_at: datetime | None = None


class ScanCreate(BaseModel):
    connector_id: uuid.UUID


class ScanRead(BaseModel):
    id: uuid.UUID
    connector_id: uuid.UUID
    status: str
    stats: dict


class AssetRead(BaseModel):
    id: uuid.UUID
    connector_id: uuid.UUID
    external_id: str
    name: str
    mime_type: str | None = None
    fingerprint: str | None = None


class FindingRead(BaseModel):
    id: uuid.UUID
    asset_id: uuid.UUID
    detector: str
    severity: str
    title: str
    description: str
    status: str
    confidence: float
