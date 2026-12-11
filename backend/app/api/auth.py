import asyncio
import re
import uuid
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import text
from sqlalchemy.exc import IntegrityError

from app.api.deps import CurrentUser, current_user
from app.core.security import DUMMY_HASH, create_token, hash_password, verify_password
from app.db.audit import audit
from app.db.session import SessionLocal, tenant_session

router = APIRouter(prefix="/auth", tags=["auth"])


class SignupIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    password: str = Field(min_length=10, max_length=200)
    company: str = Field(min_length=1, max_length=120)
    region: Literal["us-east-1", "eu-central-1", "ap-south-1"] = "ap-south-1"


class LoginIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=200)


@router.post("/signup", status_code=201)
async def signup(body: SignupIn):
    email = str(body.email).lower()
    password_hash = await asyncio.to_thread(hash_password, body.password)
    tenant_id = uuid.uuid4()
    slug = re.sub(r"[^a-z0-9]+", "-", body.company.lower()).strip("-")
    slug = f"{slug}-{tenant_id.hex[:8]}" if slug else tenant_id.hex[:8]

    try:
        async with SessionLocal() as session:
            async with session.begin():
                await session.execute(
                    text("SELECT set_config('app.tenant_id', :tenant_id, true)"),
                    {"tenant_id": str(tenant_id)},
                )
                await session.execute(
                    text(
                        "INSERT INTO organizations "
                        "(id, tenant_id, name, slug, region, created_at) "
                        "VALUES (:id, :tenant_id, :name, :slug, :region, now())"
                    ),
                    {
                        "id": tenant_id,
                        "tenant_id": tenant_id,
                        "name": body.company,
                        "slug": slug,
                        "region": body.region,
                    },
                )
                user_id = (
                    await session.execute(
                        text(
                            "INSERT INTO users "
                            "(id, email, password_hash, name, role, is_active, created_at) "
                            "VALUES (:id, :email, :password_hash, :name, 'admin', true, now()) "
                            "RETURNING id"
                        ),
                        {
                            "id": uuid.uuid4(),
                            "email": email,
                            "password_hash": password_hash,
                            "name": body.name,
                        },
                    )
                ).scalar_one()
                await session.execute(
                    text(
                        "INSERT INTO memberships "
                        "(id, tenant_id, user_id, role) "
                        "VALUES (:id, :tenant_id, :user_id, 'admin')"
                    ),
                    {"id": uuid.uuid4(), "tenant_id": tenant_id, "user_id": user_id},
                )
    except IntegrityError:
        raise HTTPException(409, "email already registered")

    return {
        "token": create_token(user_id, tenant_id, "admin"),
        "user": {
            "name": body.name,
            "email": email,
            "company": body.company,
            "role": "admin",
            "region": body.region,
        },
    }


@router.post("/login")
async def login(body: LoginIn):
    async with SessionLocal() as session:
        row = (
            await session.execute(
                text(
                    "SELECT u.id, m.tenant_id, m.role, u.name, u.email, "
                    "u.password_hash, o.name AS company, o.region "
                    "FROM users u "
                    "JOIN memberships m ON m.user_id = u.id "
                    "JOIN organizations o ON o.id = m.tenant_id "
                    "WHERE u.email = :email"
                ),
                {"email": str(body.email).lower()},
            )
        ).mappings().first()

    stored = row["password_hash"] if row else DUMMY_HASH
    valid = await asyncio.to_thread(verify_password, body.password, stored)
    if not row or not valid:
        raise HTTPException(401, "invalid email or password")

    async with tenant_session(row["tenant_id"]) as session:
        await audit(session, row["tenant_id"], row["id"], "auth.login")

    return {
        "token": create_token(row["id"], row["tenant_id"], row["role"]),
        "user": {
            "name": row["name"],
            "email": row["email"],
            "company": row["company"],
            "role": row["role"],
            "region": row["region"],
        },
    }


@router.get("/me")
async def me(user: CurrentUser = Depends(current_user)):
    async with tenant_session(user.tenant_id) as session:
        row = (
            await session.execute(
                text(
                    "SELECT u.name, u.email, m.role, o.name AS company, o.region "
                    "FROM users u "
                    "JOIN memberships m ON m.user_id = u.id "
                    "JOIN organizations o ON o.id = m.tenant_id "
                    "WHERE u.id = :user_id AND m.tenant_id = :tenant_id"
                ),
                {"user_id": user.id, "tenant_id": user.tenant_id},
            )
        ).mappings().first()
    if not row:
        raise HTTPException(401, "user no longer exists")
    return dict(row)
