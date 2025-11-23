# 🎯RBI V-CIP Compliant AI-Automated KYC Platform

> **Video Customer Identification Process (V-CIP) with AI-powered document and face verification**

---

## ✨ Project Overview

Echo Hub is a hackathon-ready, production-grade **RBI-compliant Video KYC (V-CIP) platform** that automates the customer identification process while maintaining regulatory compliance. It implements a **6-step user journey** combining AI verification with proper consent and document handling.

### 🎁 What Makes It Special

✅ **RBI V-CIP Compliant** - Proper consent, live audio-visual interaction, document verification, liveness detection  
✅ **AI-Powered** - Face recognition, OCR document extraction, liveness detection  
✅ **Production Ready** - Full error handling, validation, responsive design  
✅ **Bilingual** - English & Hindi support throughout  
✅ **Fast Setup** - Run locally in 5 minutes, no complex configuration  
✅ **Clean Codebase** - Only essential files, no bloat  

---

## 🚀 Quick Start (5 Minutes)

### Prerequisites
- **Node.js** 16+ and **npm**
- **Python** 3.8+ with pip
- **Webcam** (for live verification)

### Installation

#### 1️⃣ Frontend Setup
```bash
cd client
npm install
npm run dev
```
Frontend will run on `http://localhost:8080`

#### 2️⃣ Backend Setup (Optional - Demo Mode Works Without It)
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```
Backend will run on `http://localhost:8000`

#### 3️⃣ Open in Browser
```
http://localhost:8080
```

---

## 📋 The Workflow

```
┌─────────────────────────────────────────────────┐
│         RBI V-CIP WORKFLOW - ECHO HUB            │
└─────────────────────────────────────────────────┘

STEP 1: CONSENT & INFORMATION
├─ User reads RBI V-CIP explanation
├─ Understands process and requirements
├─ Reviews security & privacy info
└─ Gives explicit consent (checkbox)
    ↓

STEP 2: DOCUMENT UPLOAD
├─ Upload PAN Card
├─ Upload Aadhaar Front
├─ Upload Aadhaar Back
├─ Upload Selfie Photo
└─ All files validated (image format, size)
    ↓

STEP 3: PERSONAL INFORMATION
├─ Enter First Name
├─ Enter Last Name
├─ Enter Email Address
├─ Enter Date of Birth
├─ Enter Full Address
└─ Form validation (required fields, email format)
    ↓

STEP 4: PRE-VERIFICATION CHECK
├─ Review personal information
├─ Review uploaded documents
├─ Pre-verification checklist
│  ├─ All documents uploaded
│  ├─ Personal information complete
│  ├─ Internet connection active
│  ├─ Camera/microphone working
│  ├─ Proper lighting available
│  └─ Private location for verification
└─ Ready to proceed to live verification
    ↓

STEP 5: LIVE VIDEO VERIFICATION
├─ Capture Selfie (with voice guidance)
├─ Capture Aadhaar Front (with voice guidance)
├─ Capture Aadhaar Back (with voice guidance)
├─ Passive Liveness Detection (2-3 second verification)
└─ All captures verified
    ↓

STEP 6: FINAL CONFIRMATION
├─ Success message & verification summary
├─ All steps shown with checkmarks
├─ Verification status (Approved/Pending/Failed)
└─ Option to restart or proceed
```

---

## 💻 Tech Stack

### Frontend (Client)
- **React 18** - UI framework
- **Vite** - Lightning-fast dev server & build
- **TypeScript** - Type safety
- **Zustand** - Lightweight state management
- **React Router** - Client-side routing
- **TailwindCSS** - Modern styling
- **Radix UI** - Accessible components
- **Lucide Icons** - Beautiful icons
- **Web APIs** - WebRTC, Canvas, Web Speech API

### Backend (Optional)
- **FastAPI** - Python async web framework
- **Uvicorn** - ASGI server
- **face_recognition** - 99.38% accurate face detection/matching
- **pytesseract + OpenCV** - Document OCR
- **Python 3.8+** - Core language

---

## 📁 Project Structure

```
echo-hub/
├── client/                          # React Frontend
│   ├── components/
│   │   ├── KYCFlow.tsx             # Steps 1-4 (Consent, Upload, Info, Review)
│   │   ├── LiveVerificationRoom.tsx # Steps 5-6 (Live Capture, Confirmation)
│   │   └── ui/                      # Radix UI components (Button, Dialog, Input, etc.)
│   ├── pages/
│   │   └── NotFound.tsx            # 404 page
│   ├── store/
│   │   └── verificationStore.ts    # Zustand state management
│   ├── App.tsx                     # Main router & app setup
│   ├── global.css                  # Global styles
│   └── vite-env.d.ts               # Vite type definitions
├── backend/                         # FastAPI Backend (Optional)
│   ├── main.py                     # FastAPI server with 3 endpoints
│   ├── requirements.txt            # Python dependencies
│   └── test_*.py                   # Test scripts
├── shared/
│   └── api.ts                      # Shared TypeScript types
├── public/                         # Static assets
├── index.html                      # HTML entry point
├── package.json                    # Frontend dependencies
├── tsconfig.json                   # TypeScript config
├── tailwind.config.ts              # TailwindCSS config
├── vite.config.ts                  # Vite config
└── README.md                       # This file
```

---

## 🔑 Key Features

### User Experience
- ✅ **Multi-step Form** - Guided 4-step data collection
- ✅ **Live Video Capture** - WebRTC integration with 3 capture steps
- ✅ **Voice Guidance** - Web Speech API for step instructions
- ✅ **Real-time Validation** - Form validation with error messages
- ✅ **Progress Tracking** - Visual indicators for each step
- ✅ **Responsive Design** - Works on desktop and mobile
- ✅ **Bilingual Interface** - English & Hindi (in-app language switch)

### Technical Features
- ✅ **Stateful Workflow** - Zustand store tracks all data & progress
- ✅ **Error Handling** - Try-catch blocks with user-friendly messages
- ✅ **File Validation** - Image format & size checking
- ✅ **Image Compression** - Base64 encoding for network transmission
- ✅ **Browser APIs** - WebRTC (camera), Canvas (capture), Web Speech API (voice)
- ✅ **Demo Mode** - Works without backend for testing
- ✅ **TypeScript** - Full type safety

### Compliance
- ✅ **RBI Compliance** - Explicit user consent required
- ✅ **Liveness Detection** - Ensures real person, not photo
- ✅ **Document Verification** - PAN + Aadhaar capture
- ✅ **Identity Matching** - Face comparison for verification
- ✅ **Session Tracking** - Audit trail structure ready
- ✅ **Privacy Ready** - No persistent data storage

---

## 🎮 Using the Platform

### Consent Screen (Step 1)
1. Read the RBI V-CIP information
2. Switch language if needed 
3. Click "Continue"

### Document Upload (Step 2)
1. Upload 4 documents:
   - **PAN Card** - Any image (JPG/PNG)
   - **Aadhaar Front** - Any image
   - **Aadhaar Back** - Any image
   - **Selfie** - Any image
2. All 4 must be uploaded before proceeding
3. Click "Next"

### Personal Information (Step 3)
1. Fill in the form:
   - First Name (e.g., "John")
   - Last Name (e.g., "Doe")
   - Email (e.g., "john@example.com")
   - Date of Birth (e.g., "01/01/1990")
   - Full Address (e.g., "123 Main Street, City, State")
2. All fields required, email must be valid
3. Click "Review"

### Pre-Verification Review (Step 4)
1. Review all information and documents
2. Verify checklist items (at least 4 should be green)
3. Click "Start Live Verification"

### Live Video Capture (Step 5)
1. **Grant camera permission** when prompted
2. **Capture Selfie**
   - Position your face in center of video
   - Click "Capture Selfie" button
   - Move to next step
3. **Capture Aadhaar Front**
   - Hold Aadhaar card in front of camera
   - Click "Capture Aadhaar Front"
   - Move to next step
4. **Capture Aadhaar Back**
   - Hold Aadhaar card (back side) in front
   - Click "Capture Aadhaar Back"
   - Move to liveness check
5. **Liveness Detection** (automatic, ~2 seconds)
   - System verifies you're a real person
   - Proceed to confirmation

### Confirmation (Step 6)
1. See success message
2. View all steps with checkmarks
3. See verification summary
4. Click "Start New Verification" to restart

---

## 🔌 API Endpoints (Backend)

If running backend on `http://localhost:8000`:

### 1. Health Check
```
GET /
```
**Response:**
```json
{"status": "Backend is running"}
```

### 2. Face Verification
```
POST /verify-face
Content-Type: application/json

{
  "live_image": "base64_encoded_selfie",
  "id_card_image": "base64_encoded_aadhaar"
}
```
**Response:**
```json
{
  "status": "success",
  "match": true,
  "confidence_score": 0.98
}
```

### 3. Document OCR Extraction
```
POST /extract-id
Content-Type: application/json

{
  "id_image": "base64_encoded_aadhaar"
}
```
**Response:**
```json
{
  "status": "success",
  "data": {
    "id_type": "aadhaar",
    "id_number": "XXXX-XXXX-1234",
    "dob": "1990-01-01"
  }
}
```

---

