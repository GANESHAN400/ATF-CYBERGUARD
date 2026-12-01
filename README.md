# ATF-CyberGuard

Real-time AI-powered Zero-Trust Network Intrusion Detection and Monitoring Dashboard built with FastAPI, WebSockets, Scikit-Learn, SHAP explainability, and React (Vite).

## Features
* **Live Packet Capture & Simulation:** Captures live IP flows via `tshark` with automatic fallback to real-time simulated network traffic.
* **AI Threat Classification:** Classifies network flows (`NORMAL`, `SUSPICIOUS`, `ATTACK`) with rule-based overrides and dynamic Zero-Trust scoring.
* **Explainable AI (SHAP):** Streams per-feature SHAP impact values for real-time model transparency.
* **Interactive Dashboard:** React + Vite frontend with live network topology graph, activity logs, alerts, and blocked node tracking.

## Tech Stack
* **Backend:** Python 3.12, FastAPI, Uvicorn, WebSockets, Scikit-Learn, NumPy, Joblib
* **Frontend:** React, Vite, React Router, `react-force-graph-2d`

## Quick Start

### 1. Backend
```bash
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m app.model.train
uvicorn app.main:app --reload --port 8000