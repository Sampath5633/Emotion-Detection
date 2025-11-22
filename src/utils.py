# src/utils.py
import os
import joblib
import numpy as np
import pandas as pd
from deepface import DeepFace

# Define emotions order expected by your joblib model or mapping
# If your joblib outputs strings directly, the joblib model.predict(...) will return label string
# otherwise adjust accordingly.
EMOTIONS = ['angry','disgust','fear','happy','sad','surprise','neutral']

MODELS_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "models")
DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data")

def load_emotion_model(path=None):
    """Load scikit-learn / joblib model (that expects face embeddings)."""
    if path is None:
        path = os.path.join(MODELS_DIR, 'emotion_model.joblib')
    model = joblib.load(path)
    return model

def load_songs_metadata(csv_path=None):
    if csv_path is None:
        csv_path = os.path.join(DATA_DIR, 'songs_metadata.csv')
    df = pd.read_csv(csv_path)
    return df

# Use DeepFace to get a face embedding vector for an image array (BGR or RGB).
def get_embedding_from_image(img_bgr):
    """
    img_bgr: np.array (OpenCV image in BGR color)
    returns: 1D numpy array embedding
    """
    # DeepFace expects images in RGB
    img_rgb = img_bgr[..., ::-1]
    # DeepFace.represent returns list of dicts; use model_name 'VGG-Face' or 'Facenet'
    # We call with enforce_detection=True by default so it will find face.
    rep = DeepFace.represent(img_rgb, model_name='VGG-Face', enforce_detection=True)
    # In some versions rep is a list with one dict containing 'embedding'
    if isinstance(rep, list) and len(rep) > 0:
        emb = rep[0].get('embedding') if isinstance(rep[0], dict) else None
    elif isinstance(rep, dict):
        emb = rep.get('embedding')
    else:
        emb = None

    if emb is None:
        # fallback: DeepFace would normally throw; return None
        return None
    emb_arr = np.array(emb).astype('float32')
    return emb_arr.reshape(1, -1)

def predict_emotion_from_bgr_image(img_bgr, model):
    """
    img_bgr: OpenCV BGR image (face crop preferred)
    model: joblib model (expects embedding vector)
    returns: predicted_label (string) and optionally probabilities
    """
    emb = get_embedding_from_image(img_bgr)
    if emb is None:
        return None, None
    # model might be trained to predict label name directly, or numeric index.
    try:
        pred = model.predict(emb)  # often returns array of label strings
        label = pred[0]
    except Exception as e:
        # try predict_proba -> index
        try:
            probs = model.predict_proba(emb)[0]
            idx = int(np.argmax(probs))
            label = EMOTIONS[idx] if idx < len(EMOTIONS) else str(idx)
        except Exception as e2:
            raise RuntimeError("Model prediction failed: " + str(e2))
    # also try to get probabilities if supported
    prob_map = None
    if hasattr(model, 'predict_proba'):
        try:
            probs = model.predict_proba(emb)[0]
            # If model.classes_ exist:
            classes = getattr(model, 'classes_', None)
            if classes is not None:
                prob_map = {str(classes[i]): float(probs[i]) for i in range(len(classes))}
            else:
                prob_map = {EMOTIONS[i]: float(probs[i]) for i in range(len(probs))}
        except Exception:
            prob_map = None
    return label, prob_map

def recommend_songs_for_emotion(emotion_label, songs_df, k=5):
    """
    Simple recommender: return top K songs with mood == emotion_label.
    If fewer than k, fill with neutral songs.
    """
    if 'mood' not in songs_df.columns:
        # if no mood column, return first K
        return songs_df.head(k).to_dict(orient='records')
    matches = songs_df[songs_df['mood'].str.lower() == str(emotion_label).lower()]
    if len(matches) >= k:
        return matches.sample(n=min(k, len(matches))).to_dict(orient='records')

    else:
        # fill with neutral or random
        others = songs_df[songs_df['mood'].str.lower() == 'neutral']
        result = list(matches.to_dict(orient='records'))
        needed = k - len(result)
        if len(others) >= needed:
            result += others.sample(n=needed, random_state=42).to_dict(orient='records')
        else:
            # fallback: random other songs
            remaining = songs_df.drop(matches.index)
            result += remaining.sample(n=needed, random_state=42).to_dict(orient='records')
        return result
