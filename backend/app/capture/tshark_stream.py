import asyncio
import random
import shutil
import subprocess
import time
from typing import AsyncGenerator, Dict, Any

from app.state import state

INTERNAL_IPS = ["192.168.1.10", "192.168.1.15", "192.168.1.22", "192.168.1.40"]
EXTERNAL_IPS = ["10.0.0.5", "172.16.0.8", "45.33.32.156", "185.220.101.4"]
ATTACKER_IP = "203.0.113.99"


def _generate_simulated_packet() -> Dict[str, Any]:
    mode = state.simulation_mode

    if mode == "ddos":
        return {
            "src_ip": ATTACKER_IP,
            "dst_ip": "192.168.1.10",
            "protocol": "UDP",
            "packet_size": random.randint(1200, 1500),
            "packets_per_sec": random.randint(800, 2500),
            "dst_port": random.choice([80, 443, 53]),
            "timestamp": time.time(),
            "simulated_attack": "DDoS Flood",
        }

    if mode == "portscan":
        return {
            "src_ip": "198.51.100.42",
            "dst_ip": random.choice(INTERNAL_IPS),
            "protocol": "TCP",
            "packet_size": random.randint(40, 74),
            "packets_per_sec": random.randint(120, 400),
            "dst_port": random.randint(1, 65535),
            "timestamp": time.time(),
            "simulated_attack": "Port Scan",
        }

    # Normal traffic
    return {
        "src_ip": random.choice(INTERNAL_IPS),
        "dst_ip": random.choice(EXTERNAL_IPS),
        "protocol": random.choice(["TCP", "HTTPS", "DNS"]),
        "packet_size": random.randint(64, 512),
        "packets_per_sec": random.randint(5, 45),
        "dst_port": random.choice([443, 80, 53, 22]),
        "timestamp": time.time(),
        "simulated_attack": None,
    }


async def packet_stream(interface: str = "Wi-Fi") -> AsyncGenerator[Dict[str, Any], None]:
    """Yields live tshark packets when available, or reactive simulated traffic."""
    tshark_path = shutil.which("tshark")

    if not tshark_path:
        while True:
            yield _generate_simulated_packet()
            await asyncio.sleep(0.4 if state.simulation_mode != "normal" else 1.0)
        return

    cmd = [
        tshark_path,
        "-i", interface,
        "-l",
        "-T", "fields",
        "-e", "ip.src",
        "-e", "ip.dst",
        "-e", "frame.len",
        "-e", "_ws.col.Protocol",
    ]
    proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True)

    try:
        while True:
            # If user triggered an attack demo from the UI, inject simulated attack packets
            if state.simulation_mode != "normal":
                yield _generate_simulated_packet()
                await asyncio.sleep(0.35)
                continue

            line = await asyncio.to_thread(proc.stdout.readline)
            if not line:
                yield _generate_simulated_packet()
                await asyncio.sleep(1.0)
                continue

            parts = line.strip().split("\t")
            if len(parts) >= 4 and parts[0] and parts[1]:
                yield {
                    "src_ip": parts[0],
                    "dst_ip": parts[1],
                    "packet_size": int(parts[2]) if parts[2].isdigit() else 128,
                    "protocol": parts[3],
                    "packets_per_sec": random.randint(10, 60),
                    "dst_port": 443,
                    "timestamp": time.time(),
                    "simulated_attack": None,
                }
    finally:
        proc.terminate()