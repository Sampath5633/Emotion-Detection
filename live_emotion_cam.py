# live_emotion_cam.py

import cv2
import numpy as np
from mtcnn import MTCNN
from tensorflow.keras.models import load_model
from model_builder import build_model
import os

# ------------------------------
# Emotion Labels
# ------------------------------
EMOTIONS = ['Angry','Disgust','Fear','Happy','Sad','Surprise','Neutral']

# ------------------------------
# Load Model
# ------------------------------
MODEL_PATH = r"D:\NNDL\moodmusic\models\emotion_detection_model.h5"

print("🔄 Building model architecture...")
model = build_model()

print("🔄 Loading weights...")
model.load_weights(MODEL_PATH)

print("✅ Emotion model loaded successfully!")

# ------------------------------
# MTCNN Face Detector
# ------------------------------
detector = MTCNN()

# ------------------------------
# Webcam
# ------------------------------
cap = cv2.VideoCapture(0)
if not cap.isOpened():
    print("❌ Cannot access webcam")
    exit()

print("🎥 Live Emotion Detection Started — Press 'q' to quit.\n")


# ------------------------------
# Preprocess Face Function
# ------------------------------
def preprocess_face(face_img):
    face = cv2.resize(face_img, (48,48))
    face = cv2.cvtColor(face, cv2.COLOR_BGR2GRAY)
    face = face.astype("float32") / 255.0
    face = np.expand_dims(face, -1)  # (48,48,1)
    face = np.expand_dims(face, 0)   # (1,48,48,1)
    return face


# ------------------------------
# Emotion File Path
# ------------------------------
emotion_file = os.path.join(os.getcwd(), "current_emotion.txt")


# ------------------------------
# MAIN LOOP
# ------------------------------
while True:
    ret, frame = cap.read()
    if not ret:
        break

    faces = detector.detect_faces(frame)

    for f in faces:
        x, y, w, h = f["box"]
        x = max(0, x)
        y = max(0, y)

        face_img = frame[y:y+h, x:x+w]

        if face_img.size == 0:
            continue

        # Preprocess
        face_input = preprocess_face(face_img)

        # Predict
        preds = model.predict(face_input)[0]
        emotion_idx = int(np.argmax(preds))
        emotion = EMOTIONS[emotion_idx]

        # ------------------------------
        # SAVE EMOTION TO FILE
        # ------------------------------
        try:
            with open(emotion_file, "w") as ftxt:
                ftxt.write(emotion)
        except:
            print("⚠ Could not write current_emotion.txt")

        # Draw on screen
        cv2.rectangle(frame, (x,y), (x+w,y+h), (0,255,0), 2)
        cv2.putText(frame, emotion, (x, y - 10),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.9, (36,255,12), 2)

    cv2.imshow("Emotion Detection - Press 'q' to quit", frame)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
print("🛑 Camera closed.")
