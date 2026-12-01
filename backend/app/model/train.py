import os
import numpy as np
import joblib
from sklearn.ensemble import RandomForestClassifier

def train_model():
    """Train a lightweight Random Forest classifier on synthetic network flow features."""
    rng = np.random.default_rng(42)

    # Features: [packet_rate, byte_size, failed_connections, port_entropy]
    normal = rng.normal(loc=[20, 500, 0.2, 0.3], scale=[5, 100, 0.2, 0.1], size=(300, 4))
    suspicious = rng.normal(loc=[80, 1200, 3.0, 0.6], scale=[15, 200, 1.0, 0.1], size=(150, 4))
    attack = rng.normal(loc=[250, 3000, 12.0, 0.9], scale=[40, 500, 3.0, 0.1], size=(150, 4))

    X = np.vstack([normal, suspicious, attack])
    y = np.array(["NORMAL"] * 300 + ["SUSPICIOUS"] * 150 + ["ATTACK"] * 150)

    clf = RandomForestClassifier(n_estimators=50, random_state=42)
    clf.fit(X, y)

    out_path = os.path.join(os.path.dirname(__file__), "cyberguard_model.joblib")
    joblib.dump(clf, out_path)
    print(f"Model trained and saved to {out_path}")

if __name__ == "__main__":
    train_model()