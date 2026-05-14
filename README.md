# 🚀 Pulse: Enterprise API Observability Platform

![Pulse Banner](https://img.shields.io/badge/Status-Production%20Ready-success) ![Stack](https://img.shields.io/badge/Stack-Next.js%20%7C%20FastAPI-blue) ![License](https://img.shields.io/badge/License-MIT-purple)

**Absolute Visibility. Zero Configuration.**  
Pulse is a highly scalable, enterprise-grade SaaS platform designed to monitor microservices, inject chaos for resilience testing, and alert engineering teams of API degradation in real-time.

---

## 🌟 Core Features

### 1. Advanced Telemetry & P99 Analytics
* **Millisecond Precision:** Real-time logging of P50, P90, and P99 latency percentiles.
* **Payload & SSL Tracking:** Automatically calculates response payload byte sizes and tracks SSL/TLS certificate expiry down to the day.
* **Live WebGL Charts:** Smooth, real-time `<AreaChart>` streaming that updates dynamically every 10 seconds without page reloads.

### 2. Chaos Engineering Engine (Chaos Monkey)
* Built-in fault injection. With a single click, intentionally trigger 5000ms latency spikes and `503 Server Errors` to test system resilience, circuit breakers, and webhook alert triggers under load.

### 3. Public Status Page Generator
* A completely decoupled, public-facing status page (`/status`) that reads from the internal metrics database.
* Features a 60-tick rolling "Uptime Heatmap" and automatically shifts from "All Systems Operational" to "Partial Outage" the second a monitor fails.

### 4. Distributed Alert Webhooks
* **Zero-delay Notifications:** When an API drops or returns an unexpected JSON payload, the Python background worker instantly fires an HTTP POST payload to a Discord or Slack Webhook, alerting engineers on their phones immediately.

### 5. Enterprise Dashboard UX
* **Command Palette (`Ctrl+K`):** Global search to instantly jump to specific microservices.
* **Live Terminal UI:** A streaming, hacker-style console interface printing HTTP request results in real-time.
* **Data Portability:** One-click CSV Export generation for SLA reports and executive reviews.
* **Monitor Management:** Full CRUD capabilities with seamless "Pause/Resume" functionality to prevent false-positive alerts during server maintenance.

---

## 💻 Tech Stack

**Frontend (Client)**
* **Framework:** Next.js (App Router)
* **Styling:** Tailwind CSS v4
* **Animations:** Framer Motion
* **Visualizations:** Recharts, Lucide-React
* **Timezones:** UTC to Local (IST) dynamic synchronization

**Backend (Server)**
* **Framework:** FastAPI (Python)
* **Database:** SQLite (managed via SQLAlchemy ORM)
* **Concurrency:** `APScheduler` for asynchronous background network pings.
* **Networking:** Python `requests`, `ssl`, and `socket` standard libraries for deep packet inspection.

---

## 🏗️ System Architecture

1. **The Orchestrator (`main.py`):** The FastAPI server handles all incoming REST API requests from the dashboard and serves as the single source of truth for the database.
2. **The Worker (`worker.py`):** An asynchronous `APScheduler` job runs every 10 seconds. It pulls all `is_active` endpoints, fires concurrent HTTP requests, checks expected status codes, calculates SSL expiry via raw sockets, and saves the data (`PingLog`) back to the DB.
3. **The Webhook Engine:** If the worker detects a failure, it immediately triggers an asynchronous external HTTP `POST` to the user's defined webhook URL.
4. **The View (`page.js`):** A monolithic React application that utilizes `useEffect` polling and Framer Motion layout transitions to create a seamless, real-time SaaS experience.

---

## 🚀 How to Run Locally

### 1. Start the Backend
Open a terminal in the `backend/` directory:
```bash
pip install fastapi uvicorn sqlalchemy requests apscheduler
uvicorn main:app --reload
```
*The API will start on `http://localhost:8000`.*

### 2. Start the Frontend
Open a new terminal in the `frontend/` directory:
```bash
npm install
npm run dev
```
*The Dashboard will start on `http://localhost:3000`.*

---

## 🗺️ V2 Roadmap (Designed for Massive Scale)
The project directory already includes a `backend_v2` architecture plan designed for handling millions of requests:
* **Celery & Redis:** Replacing `APScheduler` with distributed Celery workers for horizontal scaling across multiple servers.
* **Z-Score Anomaly Detection:** Implementing statistical algorithms to detect micro-latency deviations before an actual crash occurs.
* **WebSockets:** Upgrading Next.js HTTP polling to raw WebSocket TCP streams for zero-latency UI updates.
