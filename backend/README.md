# ⚡ Backend Quick Start

This backend provides face detection, face matching, and ID-card OCR.
Your frontend teammates can run it locally using this guide.

---

## ✅ 1. System Requirements (MUST install before Python packages)

### **Windows**

* Install **CMake** (add to PATH)
* Install **Tesseract OCR** (add to PATH)

### **macOS (Homebrew)**

```
brew install cmake tesseract
```

### **Ubuntu/Debian**

```
sudo apt install cmake tesseract-ocr libtesseract-dev build-essential
```

### **Arch Linux**

```
sudo pacman -S cmake tesseract tesseract-data-eng base-devel
```

---

## ✅ 2. Install Python Dependencies

```
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate

pip install -r requirements.txt
```

---

## ✅ 3. Run the Server

```
uvicorn main:app --reload
```

* Base URL: **[http://127.0.0.1:8000](http://127.0.0.1:8000)**
* Swagger Docs: **[http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)**

---

# 📡 API Overview

## 1. Live Face Detection (WebSocket)

Used for the liveness check screen.

**URL:** `ws://127.0.0.1:8000/ws/face-check`
**Send:** Base64-encoded JPEG frames
**Receive:**

```
{ "status": "face_detected", "count": 1 }
```

or

```
{ "status": "no_face" }
```

---

## 2. Biometric Verification (Face Match)

**POST** `/verify-face`

**Request Body:**

```
{
  "live_image": "data:image/jpeg;base64,...",
  "id_card_image": "data:image/jpeg;base64,..."
}
```

**Response:**

```
{
  "status": "success",
  "match": true,
  "confidence_score": 0.92
}
```

---

## 3. ID Card OCR (PAN / Aadhaar)

**POST** `/extract-id`

**Request Body:**

```
{
  "id_image": "data:image/jpeg;base64,..."
}
```

**Response:**

```
{
  "status": "success",
  "data": {
    "id_type": "PAN",
    "id_number": "ABCDE1234F",
    "dob": "25/04/1990",
    "raw_text": []
  }
}
```

---

# ⚠️ Troubleshooting

### **dlib import errors**

* CMake was not installed before the Python packages.
* Fix: delete `venv/` → reinstall.

### **TesseractNotFoundError**

* Tesseract is not in PATH.
* Windows users must reinstall with **“Add to PATH”** enabled.

### **OSError: Disk quota exceeded**

```
pip cache purge
```

Or use the lightweight Tesseract-only branch.

---

# 🛠 Project Structure

```
backend/
 ├── main.py            # FastAPI server
 ├── requirements.txt   # Python deps
 ├── test_camera.py     # Webcam test
 └── test_ocr.py        # OCR test
```

