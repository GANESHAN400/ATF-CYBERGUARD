from app.capture.parser import parse_tshark_line
from app.features.feature_engine import feature_engine
from app.model.predict import predict_status
from app.model.shap_engine import get_shap_values
from app.policy.decision import evaluate_policy
from app.utils.helpers import get_timestamp

def process_packet_line(line: str) -> dict | None:
    """Full end-to-end packet processing pipeline."""
    parsed = parse_tshark_line(line)
    if not parsed:
        return None

    src, dst = parsed["src"], parsed["dst"]
    features = feature_engine.extract(src, dst)
    raw_status = predict_status()
    decision = evaluate_policy(src, dst, raw_status)
    shap = get_shap_values()

    return {
        "node": src,
        "target": dst,
        "trust": decision["trust"],
        "status": decision["status"],
        "action": decision["action"],
        "shap": shap,
        "packet_count": features["packet_count"],
        "timestamp": get_timestamp(),
    }