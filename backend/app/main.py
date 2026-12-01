from fastapi import FastAPI, WebSocket
from app.websocket import websocket_endpoint

app = FastAPI()

@app.get("/")
def read_root():
    return {"message": "Backend running 🚀"}

@app.websocket("/ws")
async def websocket_route(websocket: WebSocket):
    await websocket_endpoint(websocket)