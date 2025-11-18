import requests
import base64

# Helper to load file as base64
def load_as_b64(filename):
    with open(filename, "rb") as f:
        return base64.b64encode(f.read()).decode('utf-8')

url = "http://127.0.0.1:8000/verify-face"

# Load your local images
payload = {
    "live_image": load_as_b64("photo1.jpg"),
    "id_card_image": load_as_b64("photo2.jpg")
}

print("Sending request to verify faces...")
response = requests.post(url, json=payload)
print(response.json())
