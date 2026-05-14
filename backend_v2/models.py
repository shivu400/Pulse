from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Float
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base

class Organization(Base):
    __tablename__ = "organizations"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    api_key_hash = Column(String) # For Rate Limiting
    
    users = relationship("User", back_populates="organization")
    monitors = relationship("Monitor", back_populates="organization")

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    role = Column(String, default="viewer") # Roles: admin, developer, viewer
    org_id = Column(Integer, ForeignKey("organizations.id"))
    
    organization = relationship("Organization", back_populates="users")

class Monitor(Base):
    __tablename__ = "monitors"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    url = Column(String)
    method = Column(String, default="GET")
    
    # Secret Management (Encrypted at rest)
    encrypted_headers = Column(String) 
    encrypted_webhook = Column(String) 
    
    # Circuit Breaker State
    circuit_state = Column(String, default="CLOSED") # CLOSED, OPEN, HALF_OPEN
    failure_count = Column(Integer, default=0)
    
    org_id = Column(Integer, ForeignKey("organizations.id"))
    organization = relationship("Organization", back_populates="monitors")

class AuditLog(Base):
    __tablename__ = "audit_logs"
    id = Column(Integer, primary_key=True, index=True)
    action = Column(String) # e.g., "monitor_created", "role_changed"
    user_id = Column(Integer, ForeignKey("users.id"))
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
