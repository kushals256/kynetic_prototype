import cv2
import numpy as np
import base64
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from pydantic import BaseModel
import face_recognition
import pytesseract # <--- CHANGED
import re

app = FastAPI()

# --- DATA MODELS ---
class FaceMatchRequest(BaseModel):
    live_image: str
    id_card_image: str

class OCRRequest(BaseModel):
    id_image: str

# --- HELPER FUNCTIONS ---
def base64_to_cv2(base64_string):
    """Decodes a base64 string to an OpenCV image."""
    try:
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
            frame = base64_to_cv2(data)
            if frame is None: continue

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
        live_img = base64_to_cv2(data.live_image)
        id_img = base64_to_cv2(data.id_card_image)

        if live_img is None or id_img is None:
            return {"status": "error", "message": "Invalid image data"}

        live_rgb = cv2.cvtColor(live_img, cv2.COLOR_BGR2RGB)
        id_rgb = cv2.cvtColor(id_img, cv2.COLOR_BGR2RGB)

        live_encodings = face_recognition.face_encodings(live_rgb)
        id_encodings = face_recognition.face_encodings(id_rgb)

        if len(live_encodings) == 0:
            return {"status": "fail", "message": "No face found in Live Image"}
        if len(id_encodings) == 0:
            return {"status": "fail", "message": "No face found in ID Card"}

        match_result = face_recognition.compare_faces([id_encodings[0]], live_encodings[0], tolerance=0.6)
        distance = face_recognition.face_distance([id_encodings[0]], live_encodings[0])

        return {
            "status": "success",
            "match": bool(match_result[0]),
            "confidence_score": float(1 - distance[0])
        }

    except Exception as e:
        return {"status": "error", "message": str(e)}

@app.post("/extract-id")
async def extract_id_data(data: OCRRequest):
    try:
        frame = base64_to_cv2(data.id_image)
        if frame is None:
            return {"status": "error", "message": "Invalid image"}

        # --- PRE-PROCESSING ---
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        # Otsu's thresholding helps separate text from the fancy background patterns
        _, thresh = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)

        # --- TESSERACT ---
        # We use custom config to whitelist typical ID characters if needed,
        # but default is fine for hackathon.
        full_text = pytesseract.image_to_string(thresh)

        # --- SMART PARSING ---
        # PAN: 5 Letters, 4 Digits, 1 Letter (e.g., ABCDE1234F)
        pan_pattern = r"[A-Z]{5}[0-9]{4}[A-Z]{1}"

        # AADHAAR: 4 digits space 4 digits space 4 digits (e.g., 1234 5678 9012)
        # We use \s? to allow optional spaces in case OCR misses a space
        aadhaar_pattern = r"\d{4}\s?\d{4}\s?\d{4}"

        # Date: DD/MM/YYYY or DD-MM-YYYY
        dob_pattern = r"\d{2}[/-]\d{2}[/-]\d{4}"

        pan_match = re.search(pan_pattern, full_text)
        aadhaar_match = re.search(aadhaar_pattern, full_text)
        dob_match = re.search(dob_pattern, full_text)

        # Determine ID Type
        detected_type = "UNKNOWN"
        detected_number = None

        if pan_match:
            detected_type = "PAN"
            detected_number = pan_match.group(0)
        elif aadhaar_match:
            detected_type = "AADHAAR"
            detected_number = aadhaar_match.group(0)

        extracted_data = {
            "raw_text": full_text.split('\n'),
            "id_type": detected_type,
            "id_number": detected_number,
            "dob": dob_match.group(0) if dob_match else None
        }

        return {"status": "success", "data": extracted_data}

    except Exception as e:
        return {"status": "error", "message": str(e)}
