from collections import defaultdict
import time

class FeatureEngine:
    """Tracks lightweight per-IP traffic features in memory."""

    def __init__(self):
        self.packet_counts = defaultdict(int)
        self.last_seen = {}

    def extract(self, src: str, dst: str) -> dict:
        now = time.time()
        self.packet_counts[src] += 1
        delta = now - self.last_seen.get(src, now)
        self.last_seen[src] = now

        return {
            "src": src,
            "dst": dst,
            "packet_count": self.packet_counts[src],
            "inter_arrival": round(delta, 4),
        }

feature_engine = FeatureEngine()