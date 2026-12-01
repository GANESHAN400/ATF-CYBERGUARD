from fastapi import WebSocket, WebSocketDisconnect
from app.services.pipeline import process_packet_line
from app.config import INTERFACE
from app.utils.logger import get_logger
import asyncio
import random
import shutil
import subprocess

logger = get_logger("WebSocket")

SIMULATED_FLOWS = [
    ("192.168.56.101", "192.168.56.1"),
    ("192.168.56.103", "192.168.56.101"),
    ("192.168.56.104", "10.0.0.5"),
    ("192.168.56.102", "192.168.56.101"),  # ATTACK override
    ("192.168.56.102", "192.168.56.105"),  # SUSPICIOUS override
]

async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    logger.info("WebSocket connected")

    process = None
    use_simulation = shutil.which("tshark") is None

    if not use_simulation:
        try:
            process = subprocess.Popen(
                [
                    "tshark",
                    "-i", INTERFACE,
                    "-l",
                    "-T", "fields",
                    "-e", "ip.src",
                    "-e", "ip.dst",
                    "-f", "ip",
                ],
                stdout=subprocess.PIPE,
                stderr=subprocess.DEVNULL,
                text=True,
            )
        except Exception as e:
            logger.warning(f"tshark failed to start ({e}); switching to simulation mode.")
            use_simulation = True
    else:
        logger.warning("tshark not found; running in live simulation mode.")

    try:
        while True:
            if use_simulation:
                src, dst = random.choice(SIMULATED_FLOWS)
                line = f"{src}\t{dst}"
                await asyncio.sleep(1.2)
            else:
                line = await asyncio.to_thread(process.stdout.readline)
                if not line:
                    if process.poll() is not None:
                        logger.warning("tshark exited; switching to simulation mode.")
                        use_simulation = True
                    await asyncio.sleep(0.05)
                    continue

            data = process_packet_line(line)
            if data:
                logger.info(f"SENDING: {data['node']} -> {data['target']} [{data['status']}]")
                await websocket.send_json(data)

    except WebSocketDisconnect:
        logger.info("Client disconnected")
    except Exception as e:
        logger.error(f"WebSocket error: {e}")
    finally:
        if process and process.poll() is None:
            logger.info("Stopping tshark...")
            process.terminate()