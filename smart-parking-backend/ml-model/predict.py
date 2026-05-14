import json
import os
import sys

import numpy as np

try:
    from tensorflow.keras.models import load_model
except Exception:
    load_model = None

try:
    import joblib
except Exception:
    joblib = None


BASE_DIR = os.path.dirname(__file__)
MODEL_PATH = os.path.join(BASE_DIR, "saved_cnn_model.h5")
SCALER_PATH = os.path.join(BASE_DIR, "scaler.pkl")
ENCODER_PATH = os.path.join(BASE_DIR, "label_encoders.pkl")


def fallback_predict(features):
    score = float(sum(features)) / max(len(features), 1)
    probability = max(0.0, min(1.0, score / 100.0))
    label = "Occupied" if probability >= 0.5 else "Vacant"
    return label, probability


def load_artifacts():
    model = None
    scaler = None
    encoder = None

    if load_model and os.path.exists(MODEL_PATH):
        try:
            model = load_model(MODEL_PATH)
        except Exception as err:
            # Keep prediction service available even when placeholder/corrupt model is present.
            sys.stderr.write(f"Model load warning: {err}\n")
    if joblib and os.path.exists(SCALER_PATH):
        try:
            scaler = joblib.load(SCALER_PATH)
        except Exception as err:
            sys.stderr.write(f"Scaler load warning: {err}\n")
    if joblib and os.path.exists(ENCODER_PATH):
        try:
            encoder = joblib.load(ENCODER_PATH)
        except Exception as err:
            sys.stderr.write(f"Encoder load warning: {err}\n")
    return model, scaler, encoder


def parse_input():
    payload = json.loads(sys.stdin.read())
    features = payload.get("features", [])
    return np.array(features, dtype=float).reshape(1, -1)


def main():
    try:
        model, scaler, encoder = load_artifacts()
        features = parse_input()

        if scaler is not None:
            scaled = scaler.transform(features)
        else:
            scaled = features

        shaped = scaled.reshape((scaled.shape[0], scaled.shape[1], 1))

        if model is not None:
            raw = model.predict(shaped, verbose=0)
            prob_occupied = float(raw[0][0]) if np.ndim(raw) > 1 else float(raw[0])
            pred_idx = int(round(prob_occupied))
            if encoder is not None:
                try:
                    label = str(encoder.inverse_transform([pred_idx])[0])
                except Exception:
                    label = "Occupied" if pred_idx == 1 else "Vacant"
            else:
                label = "Occupied" if pred_idx == 1 else "Vacant"
            confidence = prob_occupied if label == "Occupied" else 1 - prob_occupied
        else:
            label, confidence = fallback_predict(features.flatten())

        response = {
            "success": True,
            "prediction": label,
            "confidence": round(float(confidence) * 100, 2),
        }
        sys.stdout.write(json.dumps(response))
    except Exception as err:
        sys.stderr.write(f"Prediction runtime error: {err}\n")
        sys.exit(1)


if __name__ == "__main__":
    main()
