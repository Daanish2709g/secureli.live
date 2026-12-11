from abc import ABC, abstractmethod
from collections.abc import AsyncIterator
from dataclasses import dataclass


@dataclass
class ListedAsset:
    external_id: str
    name: str
    mime_type: str | None
    metadata: dict


class Connector(ABC):
    @abstractmethod
    async def list_assets(self, checkpoint: dict | None = None) -> AsyncIterator[ListedAsset]:
        raise NotImplementedError

    @abstractmethod
    async def read_asset(self, external_id: str) -> bytes:
        raise NotImplementedError
