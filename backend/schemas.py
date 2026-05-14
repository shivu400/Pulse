from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class EndpointBase(BaseModel):
    name: str
    url: str
    method: Optional[str] = "GET"
    expected_status: Optional[int] = 200
    expected_keyword: Optional[str] = None
    environment: Optional[str] = "Production"
    body: Optional[str] = None
    check_interval_minutes: Optional[int] = 5
    headers: Optional[str] = "{}"
    webhook_url: Optional[str] = None
    is_active: Optional[bool] = True

class EndpointCreate(EndpointBase):
    pass

class EndpointResponse(EndpointBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class PingLogResponse(BaseModel):
    id: int
    endpoint_id: int
    status_code: Optional[int]
    response_time_ms: Optional[float]
    is_success: bool
    error_message: Optional[str] = None
    node_location: Optional[str] = "US-East"
    payload_size_bytes: Optional[int] = 0
    ssl_expiry_days: Optional[int] = None
    created_at: datetime

    class Config:
        from_attributes = True
