from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from typing import List, Dict
import json

router = APIRouter()

class ConnectionManager:
    def __init__(self):
        # Maps Organization IDs to active websocket connections
        self.active_connections: Dict[int, List[WebSocket]] = {}

    async def connect(self, websocket: WebSocket, org_id: int):
        await websocket.accept()
        if org_id not in self.active_connections:
            self.active_connections[org_id] = []
        self.active_connections[org_id].append(websocket)

    def disconnect(self, websocket: WebSocket, org_id: int):
        self.active_connections[org_id].remove(websocket)

    async def broadcast_to_org(self, org_id: int, message: dict):
        """
        Streams live incidents, latency updates, and health changes
        to all concurrent clients within a specific organization.
        """
        if org_id in self.active_connections:
            for connection in self.active_connections[org_id]:
                await connection.send_json(message)

manager = ConnectionManager()

@router.websocket("/ws/{org_id}/stream")
async def websocket_endpoint(websocket: WebSocket, org_id: int):
    # In production, validate JWT token here before accepting
    await manager.connect(websocket, org_id)
    try:
        while True:
            # Keep connection alive
            data = await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(websocket, org_id)
