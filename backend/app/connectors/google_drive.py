from collections.abc import AsyncIterator

import httpx

from app.connectors.base import Connector, ListedAsset


class GoogleDriveConnector(Connector):
    def __init__(self, access_token: str):
        self.access_token = access_token

    async def list_assets(self, checkpoint: dict | None = None) -> AsyncIterator[ListedAsset]:
        headers = {"Authorization": f"Bearer {self.access_token}"}
        page_token = (checkpoint or {}).get("page_token")
        async with httpx.AsyncClient(timeout=30) as client:
            while True:
                params = {
                    "fields": "nextPageToken,files(id,name,mimeType,modifiedTime,md5Checksum)",
                    "pageSize": 100,
                    "q": "trashed = false",
                }
                if page_token:
                    params["pageToken"] = page_token
                response = await client.get(
                    "https://www.googleapis.com/drive/v3/files",
                    headers=headers,
                    params=params,
                )
                response.raise_for_status()
                payload = response.json()
                for item in payload.get("files", []):
                    yield ListedAsset(
                        external_id=item["id"],
                        name=item["name"],
                        mime_type=item.get("mimeType"),
                        metadata={key: item[key] for key in ("modifiedTime", "md5Checksum") if key in item},
                    )
                page_token = payload.get("nextPageToken")
                if not page_token:
                    break

    async def read_asset(self, external_id: str) -> bytes:
        async with httpx.AsyncClient(timeout=60) as client:
            response = await client.get(
                f"https://www.googleapis.com/drive/v3/files/{external_id}?alt=media",
                headers={"Authorization": f"Bearer {self.access_token}"},
            )
            response.raise_for_status()
            return response.content
