import requests
import base64
import json

def load_as_b64(filename):
    with open(filename, "rb") as f:
        return base64.b64encode(f.read()).decode('utf-8')

url = "http://127.0.0.1:8000/extract-id"

try:
    print("Sending OCR request (First run will download models)...")
    payload = {"id_image": load_as_b64("pan_sample.jpg")}

    response = requests.post(url, json=payload)

    # Pretty print the JSON result
    print(json.dumps(response.json(), indent=2))

except FileNotFoundError:
    print("Error: Please save a 'pan_sample.jpg' in this folder first!")
