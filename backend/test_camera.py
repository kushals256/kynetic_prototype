import cv2
import base64
import asyncio
import websockets
import json

async def send_camera_stream():
    uri = "ws://127.0.0.1:8000/ws/face-check" # Make sure this matches your main.py endpoint!
    cap = cv2.VideoCapture(0)

    if not cap.isOpened():
        print("Error: Could not open webcam.")
        return

    print(f"Connecting to {uri}...")
    async with websockets.connect(uri) as websocket:
        print("Connected! Watch your server terminal.")
        while True:
            ret, frame = cap.read()
            if not ret: break

            # Encode frame to JPEG -> Base64
            _, buffer = cv2.imencode('.jpg', frame)
            jpg_as_text = base64.b64encode(buffer).decode('utf-8')

            # Send to server
            await websocket.send(jpg_as_text)

            # Wait for response
            response = await websocket.recv()
            data = json.loads(response)

            if data["status"] == "face_detected":
                print(f"✅ FACE DETECTED! Count: {data['count']}")
            else:
                print("Waiting for face...")

            # Limit to 15 FPS to save CPU
            await asyncio.sleep(0.06)

    cap.release()

if __name__ == "__main__":
    asyncio.run(send_camera_stream())
