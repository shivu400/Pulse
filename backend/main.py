from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
from apscheduler.schedulers.asyncio import AsyncIOScheduler
import models, database, schemas, worker
from database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="API Monitoring Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow Next.js frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

scheduler = AsyncIOScheduler()

@app.on_event("startup")
async def startup_event():
    # Schedule the monitoring job to run every 10 seconds for the real-time demo
    scheduler.add_job(worker.run_monitoring_checks, "interval", seconds=10)
    scheduler.start()

@app.post("/api/endpoints", response_model=schemas.EndpointResponse)
def create_endpoint(endpoint: schemas.EndpointCreate, db: Session = Depends(get_db)):
    db_endpoint = models.Endpoint(**endpoint.model_dump())
    db.add(db_endpoint)
    db.commit()
    db.refresh(db_endpoint)
    return db_endpoint

@app.get("/api/endpoints", response_model=List[schemas.EndpointResponse])
def get_endpoints(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return db.query(models.Endpoint).offset(skip).limit(limit).all()

@app.get("/api/endpoints/{endpoint_id}/logs", response_model=List[schemas.PingLogResponse])
def get_endpoint_logs(endpoint_id: int, limit: int = 50, db: Session = Depends(get_db)):
    logs = db.query(models.PingLog).filter(models.PingLog.endpoint_id == endpoint_id).order_by(models.PingLog.created_at.desc()).limit(limit).all()
    return logs

@app.delete("/api/endpoints/{endpoint_id}")
def delete_endpoint(endpoint_id: int, db: Session = Depends(get_db)):
    db_endpoint = db.query(models.Endpoint).filter(models.Endpoint.id == endpoint_id).first()
    if not db_endpoint:
        raise HTTPException(status_code=404, detail="Endpoint not found")
    db.delete(db_endpoint)
    db.commit()
    return {"message": "Endpoint deleted successfully"}

@app.put("/api/endpoints/{endpoint_id}/toggle")
def toggle_endpoint(endpoint_id: int, db: Session = Depends(get_db)):
    db_endpoint = db.query(models.Endpoint).filter(models.Endpoint.id == endpoint_id).first()
    if not db_endpoint:
        raise HTTPException(status_code=404, detail="Endpoint not found")
    db_endpoint.is_active = not db_endpoint.is_active
    db.commit()
    return {"message": "Endpoint toggled", "is_active": db_endpoint.is_active}

@app.post("/api/endpoints/{endpoint_id}/chaos")
def inject_chaos(endpoint_id: int, db: Session = Depends(get_db)):
    db_endpoint = db.query(models.Endpoint).filter(models.Endpoint.id == endpoint_id).first()
    if not db_endpoint:
        raise HTTPException(status_code=404, detail="Endpoint not found")
    
    for i in range(5):
        fake_log = models.PingLog(
            endpoint_id=endpoint_id,
            status_code=503,
            response_time_ms=5000.0,
            is_success=False,
            error_message="[CHAOS MONKEY] Intentional Fault Injected",
            payload_size_bytes=0,
            ssl_expiry_days=None
        )
        db.add(fake_log)
    db.commit()
    return {"message": "Chaos injected successfully"}
