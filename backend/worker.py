import httpx
import time
import json
import random
from sqlalchemy.orm import Session
from database import SessionLocal
import models
import logging
import ssl
import socket
from urllib.parse import urlparse
from datetime import datetime

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

NODES = ["US-East", "EU-Central", "Asia-South", "US-West"]

def get_ssl_expiry_days(url: str) -> int:
    try:
        parsed = urlparse(url)
        if parsed.scheme != "https": return None
        hostname = parsed.hostname
        port = parsed.port or 443
        context = ssl.create_default_context()
        with socket.create_connection((hostname, port), timeout=3.0) as sock:
            with context.wrap_socket(sock, server_hostname=hostname) as ssock:
                cert = ssock.getpeercert()
                expiry_date = datetime.strptime(cert['notAfter'], r'%b %d %H:%M:%S %Y %Z')
                days_left = (expiry_date - datetime.utcnow()).days
                return days_left
    except:
        return None

async def send_webhook_alert(webhook_url: str, endpoint_name: str, status_code: int, error_msg: str):
    try:
        async with httpx.AsyncClient() as client:
            payload = {
                "content": f"🚨 **[URGENT]** Your API `{endpoint_name}` just went down!\n**Status:** {status_code}\n**Error:** {error_msg}"
            }
            await client.post(webhook_url, json=payload)
            logger.info(f"Webhook alert sent for {endpoint_name}")
    except Exception as e:
        logger.error(f"Failed to send webhook: {e}")

async def ping_endpoint(endpoint: models.Endpoint, db: Session):
    logger.info(f"Pinging {endpoint.url}...")
    start_time = time.time()
    
    is_success = False
    status_code = None
    error_message = None
    
    # Global Node Simulation
    node_location = random.choice(NODES)
    simulated_latency_delay = 0
    if node_location in ["Asia-South", "EU-Central"]:
        simulated_latency_delay = random.uniform(0.05, 0.15) # Add 50-150ms to simulate geographic distance
        
    try:
        headers = json.loads(endpoint.headers) if endpoint.headers else {}
    except:
        headers = {}
        
    try:
        req_body = json.loads(endpoint.body) if endpoint.body else None
    except:
        req_body = None
        
    payload_size = 0
    ssl_days = get_ssl_expiry_days(endpoint.url)
        
    try:
        async with httpx.AsyncClient(timeout=10.0, headers=headers) as client:
            if endpoint.method.upper() == "GET":
                response = await client.get(endpoint.url)
            elif endpoint.method.upper() == "POST":
                response = await client.post(endpoint.url, json=req_body)
            elif endpoint.method.upper() == "PUT":
                response = await client.put(endpoint.url, json=req_body)
            else:
                response = await client.request(endpoint.method, endpoint.url, json=req_body)
                
            payload_size = len(response.content) if response.content else 0
            status_code = response.status_code
            is_success = (status_code == endpoint.expected_status)
            
            if is_success and endpoint.expected_keyword:
                if endpoint.expected_keyword not in response.text:
                    is_success = False
                    error_message = f"Missing keyword: '{endpoint.expected_keyword}'"
                    
            if not is_success and not error_message:
                error_message = f"Expected {endpoint.expected_status}, got {status_code}"
                
    except Exception as e:
        error_message = str(e)
        logger.error(f"Error pinging {endpoint.url}: {error_message}")
        
    response_time_ms = ((time.time() - start_time) + simulated_latency_delay) * 1000
    
    # Save log
    ping_log = models.PingLog(
        endpoint_id=endpoint.id,
        status_code=status_code,
        response_time_ms=response_time_ms,
        is_success=is_success,
        error_message=error_message,
        node_location=node_location,
        payload_size_bytes=payload_size,
        ssl_expiry_days=ssl_days
    )
    db.add(ping_log)
    db.commit()
    
    # Trigger Webhook Alert if failed
    if not is_success and endpoint.webhook_url:
        await send_webhook_alert(endpoint.webhook_url, endpoint.name, status_code, error_message)
        
    logger.info(f"Ping result for {endpoint.url} from {node_location}: Success={is_success}, Time={response_time_ms:.2f}ms")

async def run_monitoring_checks():
    db = SessionLocal()
    try:
        endpoints = db.query(models.Endpoint).filter(models.Endpoint.is_active == True).all()
        for ep in endpoints:
            await ping_endpoint(ep, db)
    finally:
        db.close()
