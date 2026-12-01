import random

def get_shap_values():
    return {
        "DNS": round(random.uniform(0, 1), 2),
        "PORTS": round(random.uniform(0, 1), 2),
        "CPU": round(random.uniform(0, 1), 2),
        "FAILS": round(random.uniform(0, 1), 2),
        "SSL": round(random.uniform(0, 1), 2),
        "OUTBOUND": round(random.uniform(0, 1), 2)
    }