import numpy as np
from sklearn.ensemble import IsolationForest

# 🔥 TRAIN SIMPLE MODEL
model = IsolationForest(contamination=0.2, random_state=42)

# dummy training data (normal behavior)
X_train = np.random.rand(100, 3)
model.fit(X_train)


def predict_status():
    # simulate incoming packet features
    features = np.random.rand(1, 3)

    result = model.predict(features)

    if result[0] == -1:
        return "ATTACK"
    else:
        return "SAFE"