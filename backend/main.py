import cv2
import numpy as np
import base64
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from pydantic import BaseModel
import pytesseract
import re
from sklearn.metrics.pairwise import cosine_similarity
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins (ok for hackathon)
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods (POST, GET, OPTIONS, etc.)
    allow_headers=["*"],  # Allows all headers
)
# --- DATA MODELS ---
class FaceMatchRequest(BaseModel):
    live_image: str
    id_card_image: str
    geo_tag: str = "UNKNOWN"  # RBI Mandatory Geolocation

class OCRRequest(BaseModel):
    id_image: str

class RiskCheckRequest(BaseModel):
    name: str
    pan_number: str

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

def detect_faces_and_extract_features(image):
    """Detect faces using OpenCV cascade classifier and extract features."""
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    face_cascade = cv2.CascadeClassifier(
        cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
    )
    # minNeighbors: Lower = more sensitive (more false positives)
    # Default: 4 | If demo fails often: try 3
    # Ensure card is flat and well-lit for best results
    faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=4, minSize=(20, 20))
    
    if len(faces) == 0:
        return None, None
    
    # Get the largest face
    face = max(faces, key=lambda f: f[2] * f[3])
    x, y, w, h = face
    
    # Extract face region
    face_roi = image[y:y+h, x:x+w]
    
    # Simple feature extraction using HOG
    resized_face = cv2.resize(face_roi, (64, 64))
    gray_face = cv2.cvtColor(resized_face, cv2.COLOR_BGR2GRAY)
    features = cv2.HOGDescriptor((64, 64), (16, 16), (8, 8), (8, 8), 9).compute(gray_face)
    
    return face, features.flatten()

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

            face, features = detect_faces_and_extract_features(frame)

            if face is not None:
                await websocket.send_json({"status": "face_detected", "count": 1})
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

        # Log geolocation for audit trail
        print(f"[AUDIT LOG] Geolocation Tag: {data.geo_tag}")

        # Extract face features
        live_face, live_features = detect_faces_and_extract_features(live_img)
        id_face, id_features = detect_faces_and_extract_features(id_img)

        if live_features is None:
            return {"status": "fail", "message": "No face found in Live Image"}
        if id_features is None:
            return {"status": "fail", "message": "No face found in ID Card"}

        # Compute similarity using cosine similarity
        similarity = cosine_similarity([live_features], [id_features])[0][0]
        
        # Threshold for matching (adjust as needed)
        threshold = 0.6
        match = similarity > threshold

        return {
            "status": "success",
            "match": bool(match),
            "confidence_score": float(similarity),
            "geo_tag": data.geo_tag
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

@app.post("/assess-risk")
async def assess_risk(data: RiskCheckRequest):
    """
    MOCK: Simulates checking AML (Anti-Money Laundering) and Watchlists.
    Required by Problem Statement: "Classify customer risk"
    """
    print(f"[AUDIT LOG] Starting Risk Check for: {data.name}")  # <--- Satisfies 'Auditable Trail'
    
    # Simple logic: If name contains "Test", flag it. Otherwise clear it.
    if "test" in data.name.lower():
        risk_level = "HIGH"
        status = "FLAGGED_FOR_REVIEW"
    else:
        risk_level = "LOW"
        status = "APPROVED"
        
    print(f"[AUDIT LOG] Risk Assessment Complete. Level: {risk_level}")
    
    return {
        "status": "success",
        "risk_profile": {
            "level": risk_level,
            "aml_check": "CLEAR",
            "watchlist_check": "CLEAR",
            "decision": status
        }
    }
