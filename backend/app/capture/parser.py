from typing import Optional, Dict
from app.utils.helpers import is_valid_ip

def parse_tshark_line(line: str) -> Optional[Dict[str, str]]:
    """Parse a raw tshark output line into source and destination IPs."""
    parts = line.strip().split()
    if len(parts) < 2:
        return None

    src, dst = parts[0], parts[1]
    if not (is_valid_ip(src) and is_valid_ip(dst)):
        return None

    return {"src": src, "dst": dst}