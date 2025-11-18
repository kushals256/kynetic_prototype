import cv2
import numpy as np
import base64
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from pydantic import BaseModel
import face_recognition

app = FastAPI()

# --- DATA MODELS ---
class FaceMatchRequest(BaseModel):
    live_image: str       # Base64 from webcam
    id_card_image: str    # Base64 from ID card

# --- HELPER FUNCTIONS (Global) ---
def base64_to_cv2(base64_string):
    """Decodes a base64 string to an OpenCV image."""
    try:
        # Strip header if present (data:image/jpeg;base64,...)
        if "," in base64_string:
            base64_string = base64_string.split(",")[1]

        img_bytes = base64.b64decode(base64_string)
        nparr = np.frombuffer(img_bytes, np.uint8)
        frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        return frame
    except Exception as e:
        print(f"Decoding Error: {e}")
        return None

# --- ROUTES ---
@app.get("/")
def health_check():
    return {"status": "Backend is running"}

@app.websocket("/ws/face-check")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            data = await websocket.receive_text()

            # Use the global helper
            frame = base64_to_cv2(data)

            if frame is None:
                continue

            # Face Detection Logic
            # We convert to RGB for face_recognition library
            rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            face_locations = face_recognition.face_locations(rgb_frame)

            if len(face_locations) > 0:
                await websocket.send_json({"status": "face_detected", "count": len(face_locations)})
            else:
                await websocket.send_json({"status": "no_face"})

    except WebSocketDisconnect:
        print("Client disconnected")
    except Exception as e:
        print(f"Error: {e}")
        await websocket.close()

@app.post("/verify-face")
async def verify_face(data: FaceMatchRequest):
    try:
        # 1. Decode both images using the global helper
        live_img = base64_to_cv2(data.live_image)
        id_img = base64_to_cv2(data.id_card_image)

        if live_img is None or id_img is None:
            return {"status": "error", "message": "Invalid image data"}

        # 2. Convert to RGB
        live_rgb = cv2.cvtColor(live_img, cv2.COLOR_BGR2RGB)
        id_rgb = cv2.cvtColor(id_img, cv2.COLOR_BGR2RGB)

        # 3. Get Encodings
        live_encodings = face_recognition.face_encodings(live_rgb)
        id_encodings = face_recognition.face_encodings(id_rgb)

        if len(live_encodings) == 0:
            return {"status": "fail", "message": "No face found in Live Image"}
        if len(id_encodings) == 0:
            return {"status": "fail", "message": "No face found in ID Card"}

        # 4. Compare Faces
        # Tolerance: 0.6 is standard. Lower = Stricter.
        match_result = face_recognition.compare_faces([id_encodings[0]], live_encodings[0], tolerance=0.6)
        distance = face_recognition.face_distance([id_encodings[0]], live_encodings[0])

        return {
            "status": "success",
            "match": bool(match_result[0]),
            "confidence_score": float(1 - distance[0]) # Higher score = Better match
        }

    except Exception as e:
        return {"status": "error", "message": str(e)}
