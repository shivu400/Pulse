from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Float
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from database import Base

class Endpoint(Base):
    __tablename__ = "endpoints"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    url = Column(String, index=True)
    method = Column(String, default="GET")
    expected_status = Column(Integer, default=200)
    expected_keyword = Column(String, nullable=True)
    environment = Column(String, default="Production")
    body = Column(String, nullable=True)
    check_interval_minutes = Column(Integer, default=5)
    headers = Column(String, default="{}")
    webhook_url = Column(String, nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    logs = relationship("PingLog", back_populates="endpoint", cascade="all, delete-orphan")

class PingLog(Base):
    __tablename__ = "ping_logs"

    id = Column(Integer, primary_key=True, index=True)
    endpoint_id = Column(Integer, ForeignKey("endpoints.id"))
    status_code = Column(Integer, nullable=True)
    response_time_ms = Column(Float, nullable=True)
    is_success = Column(Boolean, default=False)
    error_message = Column(String, nullable=True)
    node_location = Column(String, default="US-East")
    payload_size_bytes = Column(Integer, default=0)
    ssl_expiry_days = Column(Integer, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    endpoint = relationship("Endpoint", back_populates="logs")
