import asyncio

_task_queue: asyncio.Queue[tuple[str, dict]] | None = None


def get_queue() -> asyncio.Queue:
    global _task_queue
    if _task_queue is None:
        _task_queue = asyncio.Queue()
    return _task_queue


async def enqueue_scan_connector(scan_id: str, tenant_id: str, connector_id: str) -> None:
    await get_queue().put(("scan_connector", {
        "scan_id": scan_id,
        "tenant_id": tenant_id,
        "connector_id": connector_id,
    }))


async def enqueue_process_asset(scan_id: str, tenant_id: str, asset_id: str) -> None:
    await get_queue().put(("process_asset", {
        "scan_id": scan_id,
        "tenant_id": tenant_id,
        "asset_id": asset_id,
    }))


async def enqueue_send_alert(tenant_id: str, finding_id: str) -> None:
    await get_queue().put(("send_alert", {
        "tenant_id": tenant_id,
        "finding_id": finding_id,
    }))


async def enqueue_rescan_changed(scan_id: str, tenant_id: str, connector_id: str) -> None:
    await get_queue().put(("rescan_changed", {
        "scan_id": scan_id,
        "tenant_id": tenant_id,
        "connector_id": connector_id,
    }))
