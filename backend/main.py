import cv2
import numpy as np
import base64
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
import face_recognition

app = FastAPI()

@app.get("/")
def health_check():
    return {"status": "Backend is running"}

@app.websocket("/ws/face-check")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            # 1. Receive Base64 string
            data = await websocket.receive_text()

            # 2. Decode to Image
            if "," in data:
                data = data.split(",")[1]
            image_bytes = base64.b64decode(data)
            np_arr = np.frombuffer(image_bytes, np.uint8)
            frame = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

            # 3. Process (Face Detection)
            # Resize to 1/4 for speed during hackathon
            small_frame = cv2.resize(frame, (0, 0), fx=0.25, fy=0.25)
            rgb_small_frame = cv2.cvtColor(small_frame, cv2.COLOR_BGR2RGB)

            # The Heavy Lifting
            face_locations = face_recognition.face_locations(rgb_small_frame)

            # 4. Respond
            if len(face_locations) > 0:
                await websocket.send_json({"status": "face_detected", "count": len(face_locations)})
            else:
                await websocket.send_json({"status": "no_face"})

    except WebSocketDisconnect:
        print("Client disconnected")
    except Exception as e:
        print(f"Error: {e}")
        await websocket.close()
