from typing import Set

class CyberGuardState:
    def __init__(self):
        self.simulation_mode: str = "normal"  # "normal" | "portscan" | "ddos"
        self.blocked_ips: Set[str] = set()
        self.whitelisted_ips: Set[str] = set()

    def set_mode(self, mode: str) -> None:
        if mode in ("normal", "portscan", "ddos"):
            self.simulation_mode = mode

    def block_ip(self, ip: str) -> None:
        if ip not in self.whitelisted_ips:
            self.blocked_ips.add(ip)

    def unblock_ip(self, ip: str) -> None:
        self.blocked_ips.discard(ip)
        self.whitelisted_ips.add(ip)

state = CyberGuardState()