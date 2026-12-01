from app.config import ATTACKER_IP, TARGET_IP, TRUST_SCORES, BLOCK_THRESHOLD

def evaluate_policy(src: str, dst: str, predicted_status: str) -> dict:
    """Apply rule overrides, calculate trust score, and decide action."""
    status = predicted_status

    if src == ATTACKER_IP and dst == TARGET_IP:
        status = "ATTACK"
    elif src == ATTACKER_IP:
        status = "SUSPICIOUS"

    trust = TRUST_SCORES.get(status, 0.9)
    action = "BLOCK" if trust <= BLOCK_THRESHOLD else ("MONITOR" if status == "SUSPICIOUS" else "ALLOW")

    return {
        "status": status,
        "trust": trust,
        "action": action,
    }