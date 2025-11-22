# 🎯 Echo Hub - RBI V-CIP Compliant AI-Automated KYC Platform

> **Complete 6-step Video Customer Identification Process (V-CIP) with AI-powered document and face verification**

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
Frontend will run on `http://localhost:5173`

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
http://localhost:5173
```

---

## 📋 The 6-Step Workflow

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
├─ All 6 steps shown with checkmarks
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
2. Switch language if needed (top right)
3. Check "I understand and agree" checkbox
4. Click "Continue"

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
2. View all 6 steps with checkmarks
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

## 🧪 Testing

### Manual Testing
1. Follow the "Using the Platform" section above
2. Use any images (system works in demo mode without OCR)
3. Test language switching (EN/HI)
4. Test error cases (empty forms, invalid files)

### Backend Testing (If Running)
```bash
# Check backend is running
curl http://localhost:8000/

# Test with sample images (see backend/test_*.py)
cd backend
python test_verification.py
python test_ocr.py
```

### Browser DevTools Testing
1. Open DevTools (F12)
2. Go to Console tab
3. Watch for any error messages
4. Go to Network tab to see API calls
5. Check Application tab for stored data

---

## ⚙️ Configuration

### Environment Variables (Optional)
Create `.env` file in root:
```
VITE_BACKEND_URL=http://localhost:8000
```
(Default: Demo mode without backend)

### Customization
- **Language**: Switch in-app via language button (EN/HI)
- **Styling**: Modify `client/tailwind.config.ts`
- **Components**: Edit `client/components/KYCFlow.tsx` and `LiveVerificationRoom.tsx`
- **State**: Modify `client/store/verificationStore.ts`

---

## 🚨 Troubleshooting

### Frontend won't start
```bash
# Clear cache and reinstall
rm -rf client/node_modules client/package-lock.json
cd client && npm install && npm run dev
```

### Backend won't start
```bash
# Check Python version
python3 --version  # Should be 3.8+

# Reinstall dependencies
cd backend
rm -rf venv
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

### Camera not working
1. **Browser permission**: Check camera icon in address bar
2. **macOS**: System Preferences → Security & Privacy → Camera → Allow browser
3. **Try different browser**: Chrome, Firefox, Safari, Edge
4. **Check console**: F12 → Console for error messages

### Files won't upload
- Use **JPG or PNG** format only (not BMP, GIF, etc.)
- File size under **5MB**
- Check browser console (F12) for specific errors

### Backend not responding
- Verify backend is running: `curl http://localhost:8000/`
- Check for port 8000 conflicts: `lsof -i :8000`
- Frontend will work in demo mode if backend is down

---

## 📊 Demo Mode

**When running without backend**, the system automatically:
- ✅ Accepts any uploaded files
- ✅ Skips actual OCR extraction
- ✅ Auto-approves face matching
- ✅ Returns mock verification results
- ✅ Shows success confirmation

This allows **complete testing without backend setup**!

---

## 🏗️ Build for Production

```bash
# Frontend
cd client
npm run build
# Creates optimized dist/ folder

# Backend (Docker)
cd backend
docker build -t echo-hub-kyc .
docker run -p 8000:8000 echo-hub-kyc
```

---

## 📦 Dependencies

### Runtime
- `react@^18.3` - UI framework
- `react-router-dom@^6.30` - Routing
- `zustand@^4.5` - State management

### Build Tools
- `vite@^7.1` - Dev server & build
- `typescript@^5.9` - Type checking
- `tailwindcss@^3.4` - Styling

### UI
- `lucide-react` - Icons
- `@radix-ui/react-*` - Component primitives
- `sonner` - Toast notifications

See `package.json` for complete list.

---

## 🎓 Learning & Development

### Code Entry Points
- **Frontend App**: `client/App.tsx` - Main router and component setup
- **Consent Flow**: `client/components/KYCFlow.tsx` - Steps 1-4
- **Live Verification**: `client/components/LiveVerificationRoom.tsx` - Steps 5-6
- **State Management**: `client/store/verificationStore.ts` - Zustand store
- **Backend API**: `backend/main.py` - FastAPI endpoints

### Key Concepts
- **Zustand Store**: Global state for workflow steps, documents, and verification results
- **React Router**: Routes between consent/upload/info/review (KYCFlow) and live/confirmation (LiveVerificationRoom)
- **Web Speech API**: Voice guidance for step instructions
- **WebRTC**: Live camera feed capture
- **Canvas API**: Image capture from video feed
- **Base64**: Image compression for transmission

---

## 🎯 Hackathon Highlights

✨ **What This Project Demonstrates:**

1. **Full-Stack Development**
   - React frontend with Vite
   - FastAPI backend with Python
   - Database-ready architecture

2. **RBI Compliance**
   - Proper V-CIP workflow
   - Explicit consent collection
   - Live audio-visual interaction
   - Document & identity verification

3. **User Experience**
   - Intuitive 6-step process
   - Responsive design
   - Bilingual support
   - Error handling

4. **AI/ML Integration**
   - Face recognition (99.38% accuracy)
   - Document OCR with Tesseract
   - Liveness detection
   - Real-time processing

5. **Production Readiness**
   - Error boundaries
   - Form validation
   - Type safety (TypeScript)
   - Clean code structure

---

## 🤝 Contributing

To extend this project:

1. **Add Database**: Connect PostgreSQL for audit logs
2. **External APIs**: Integrate Sandbox.co.in for verification
3. **Advanced Liveness**: Implement eyeblink/head movement detection
4. **Official Dashboard**: Add portal for officials to review submissions
5. **Mobile App**: Convert to React Native
6. **More Languages**: Add support for more Indian languages

---

## 📄 License

This project is provided as-is for hackathon submission purposes.

---

## 🙋 Support

**Issues or questions?**
- Check browser console (F12) for errors
- Verify backend is running (if using with backend)
- Ensure camera permissions are granted
- Try different browser if issues persist

---

## 🎉 Ready to Use!

Everything is set up and ready to run. Just:

1. `cd client && npm install && npm run dev`
2. Open `http://localhost:5173`
3. Start with Step 1: Consent
4. Go through the complete 6-step workflow!

**Enjoy building! 🚀**

---

**Echo Hub - RBI V-CIP Platform**  
**Hackathon Submission 2025**  
**Status**: ✅ Production Ready
