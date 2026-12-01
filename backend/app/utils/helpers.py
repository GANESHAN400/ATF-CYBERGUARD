from datetime import datetime, timezone
import ipaddress

def get_timestamp() -> str:
    return datetime.now(timezone.utc).strftime("%H:%M:%S")

def is_valid_ip(ip_str: str) -> bool:
    try:
        ipaddress.ip_address(ip_str)
        return True
    except ValueError:
        return False