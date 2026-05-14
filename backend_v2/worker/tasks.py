from celery import Celery
import httpx
import time
from services.anomaly import AnomalyDetectionEngine
from services.circuit_breaker import CircuitBreaker

# Distributed Redis Worker Queue
celery_app = Celery(
    "pulse_distributed_workers", 
    broker="redis://redis:6379/0",
    backend="redis://redis:6379/1"
)

anomaly_engine = AnomalyDetectionEngine()

@celery_app.task(name="execute_distributed_ping", bind=True, max_retries=3)
def execute_ping(self, monitor_id: int, url: str):
    """
    Horizontally scalable background worker task.
    Supports exponential backoff retries via Celery.
    """
    start_time = time.time()
    try:
        response = httpx.get(url, timeout=10.0)
        latency = (time.time() - start_time) * 1000
        
        # Publish to Redis PubSub for WebSocket Live Streaming
        # redis_client.publish(f"org_{org_id}_events", json.dumps({"type": "ping", "latency": latency}))
        
        return {"status": "success", "latency": latency, "code": response.status_code}
        
    except httpx.RequestError as e:
        # Exponential Backoff Retry
        raise self.retry(exc=e, countdown=2 ** self.request.retries)
