# Kynetic V-CIP: Technical Whitepaper & Project Documentation

## 1. Executive Summary
Kynetic is a **Video Customer Identification Process (V-CIP)** platform designed to meet the stringent guidelines set by the **Reserve Bank of India (RBI)**. It enables financial institutions to onboard customers remotely through a secure, AI-assisted video interaction. The system combines real-time video streaming, geolocation tagging, optical character recognition (OCR), and facial biometrics to create a fraud-proof identity verification pipeline.

---

## 2. Technology Stack

### 2.1 Frontend (Client-Side)
The client application is a Single Page Application (SPA) optimized for performance and accessibility across devices.

*   **Core Framework:** **React 18**
    *   *Why:* React's component-based architecture allows for reusable UI elements (e.g., `CameraFeed`, `ProgressBar`) and efficient DOM updates via the Virtual DOM.
*   **Build Tool:** **Vite**
    *   *Why:* Vite provides instant server start and lightning-fast Hot Module Replacement (HMR), significantly speeding up the development cycle compared to Webpack.
*   **Language:** **TypeScript**
    *   *Why:* Strict static typing prevents runtime errors, especially when handling complex data structures like the `VerificationState` interface and API responses.
*   **State Management:** **Zustand**
    *   *Why:* A lightweight alternative to Redux. It uses a centralized transient store (`useVerificationStore`) to manage the multi-step wizard state (Consent -> Upload -> Live) without the boilerplate of Context providers.
*   **Styling:** **Tailwind CSS**
    *   *Why:* Utility-first CSS enables rapid UI development and ensures consistent design tokens (colors, spacing) across the application. It also facilitates easy implementation of dark mode and responsive layouts.
*   **UI Components:** **Radix UI** (Primitives) & **Lucide React** (Icons)
    *   *Why:* Radix provides accessible, unstyled primitives for complex interactive components (Dialogs, Tooltips), while Lucide offers a clean, consistent icon set.
*   **HTTP Client:** **Axios**
    *   *Why:* robust handling of HTTP requests with built-in interceptors and automatic JSON transformation.

### 2.2 Backend (Server-Side)
The backend is a high-performance, asynchronous REST API designed for real-time processing.

*   **Framework:** **FastAPI**
    *   *Why:* Built on Starlette and Pydantic, it offers automatic data validation and generates OpenAPI (Swagger) documentation. Its native `async/await` support is crucial for handling concurrent I/O-bound operations (OCR, Database calls).
*   **Language:** **Python 3.x**
    *   *Why:* The de-facto standard for AI/ML integration, allowing seamless usage of libraries like OpenCV and Scikit-Learn.
*   **Server:** **Uvicorn**
    *   *Why:* A lightning-fast ASGI server implementation, essential for supporting WebSockets and high-concurrency HTTP requests.
*   **Real-time Communication:** **WebSockets**
    *   *Why:* Enables a persistent, bi-directional connection for the "Face Check" loop, providing instant feedback to the user without the latency of HTTP polling.

### 2.3 AI & Computer Vision
*   **Image Processing:** **OpenCV (`opencv-python-headless`)**
    *   *Why:* Used for image manipulation (grayscale conversion, resizing) and face detection (Haar Cascades). The "headless" version is optimized for server environments without a GUI.
*   **OCR Engine:** **Tesseract OCR (`pytesseract`)**
    *   *Why:* An open-source, robust OCR engine capable of extracting text from ID cards. We use it with custom configuration to optimize for alphanumeric ID patterns.
*   **Machine Learning:** **Scikit-Learn**
    *   *Why:* Used for computing **Cosine Similarity** between facial feature vectors to determine identity matches.
*   **Data Processing:** **NumPy**
    *   *Why:* Efficient handling of image data as multi-dimensional arrays for pixel-level operations.

---

## 3. System Architecture

The system follows a **Decoupled Client-Server Architecture**, ensuring separation of concerns and independent scalability.

### 3.1 High-Level Data Flow
1.  **Initialization:**
    *   User lands on the application.
    *   **Zustand Store** initializes with default state (`consentGiven: false`, `language: 'en'`).
2.  **Pre-Verification (Client-Side):**
    *   User grants **Camera & Microphone** permissions via `navigator.mediaDevices.getUserMedia`.
    *   User grants **Geolocation** permission via `navigator.geolocation.getCurrentPosition`.
    *   Documents are uploaded and previewed locally using `FileReader` (Base64).
3.  **Live Session (WebRTC & WebSocket):**
    *   The `CameraFeed` component renders the `MediaStream` into a `<video>` element.
    *   A hidden `<canvas>` element captures frames from the video stream.
    *   Frames are sent to the backend via **WebSockets** (`/ws/face-check`) for continuous liveness detection.
4.  **Verification (API Layer):**
    *   On capture, the image is sent to `/verify-face` (POST).
    *   The backend processes the image, runs OCR (`/extract-id`), and assesses risk (`/assess-risk`).
    *   Results are returned to the client and displayed in the **Staff Portal**.

### 3.2 Component Architecture
*   **`KYCFlow.tsx`**: The main orchestrator component that switches between steps based on `store.currentStep`.
*   **`LiveVerificationRoom.tsx`**: Manages the WebRTC stream, WebSocket connection, and API orchestration.
*   **`CameraFeed.tsx`**: A pure presentational component that handles the video element and overlay guides.
*   **`LiveControls.tsx`**: Handles user interactions (Capture, Retake, Confirm) and displays status messages.

---

## 4. Data Model & Storage

### 4.1 Client-Side State (Zustand)
The `VerificationState` interface defines the shape of the application state:
```typescript
interface VerificationState {
  // User Data
  firstName: string;
  lastName: string;
  // ... other personal info

  // Documents (Blobs)
  uploadedPAN: File | null;
  uploadedAadhaarFront: File | null;
  // ... other files

  // Live Session Data
  liveSelfieImage: string | null; // Base64
  geolocation: { lat: number; lng: number } | null;
  verificationResults: VerificationResult | null;
}
```

### 4.2 Backend Data Handling (In-Memory Prototype)
*   **Images:** Received as Base64 strings, decoded into NumPy arrays for processing, and discarded after analysis to ensure privacy in the prototype.
*   **Session:** Stateless. Each API request contains all necessary context.

### 4.3 Proposed Production Schema (PostgreSQL)
*   **Table: `users`**
    *   `id` (UUID, PK)
    *   `email` (VARCHAR, Unique)
    *   `password_hash` (VARCHAR)
    *   `role` (ENUM: 'customer', 'official')
*   **Table: `kyc_sessions`**
    *   `id` (UUID, PK)
    *   `user_id` (UUID, FK)
    *   `reference_id` (VARCHAR, Unique)
    *   `status` (ENUM: 'pending', 'approved', 'rejected')
    *   `risk_score` (FLOAT)
    *   `geo_lat` (DECIMAL)
    *   `geo_lng` (DECIMAL)
    *   `created_at` (TIMESTAMP)
*   **Table: `audit_logs`**
    *   `id` (UUID, PK)
    *   `session_id` (UUID, FK)
    *   `action` (VARCHAR)
    *   `timestamp` (TIMESTAMP)

---

## 5. AI / ML / Automation Components

### 5.1 Face Verification Pipeline (`/verify-face`)
1.  **Input:** Live Selfie (Base64) + ID Card Image (Base64).
2.  **Decoding:** `base64_to_cv2` helper converts strings to OpenCV images.
3.  **Detection:** `cv2.CascadeClassifier` detects faces.
    *   *Config:* `scaleFactor=1.1`, `minNeighbors=4`.
4.  **Feature Extraction:**
    *   Face ROI (Region of Interest) is resized to 64x64.
    *   **HOG (Histogram of Oriented Gradients)** computes a feature vector representing facial structure.
5.  **Matching:**
    *   **Cosine Similarity** compares the two vectors.
    *   Formula: `dot(A, B) / (norm(A) * norm(B))`
    *   Threshold: > 0.6 implies a match.

### 5.2 Optical Character Recognition (`/extract-id`)
1.  **Preprocessing:**
    *   `cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)`: Convert to grayscale.
    *   `cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)`: Binarize image to separate text from background.
2.  **Extraction:** `pytesseract.image_to_string(thresh)` extracts raw text.
3.  **Parsing:** Regular Expressions (Regex) extract structured data:
    *   **PAN:** `[A-Z]{5}[0-9]{4}[A-Z]{1}`
    *   **Aadhaar:** `\d{4}\s?\d{4}\s?\d{4}`
    *   **DOB:** `\d{2}[/-]\d{2}[/-]\d{4}`

### 5.3 Risk Assessment (`/assess-risk`)
*   **Logic:** A rule-based engine that checks extracted names against a mock "Watchlist".
*   **Audit:** Logs the check start and end time for compliance.

---

## 6. Security & Compliance

### 6.1 RBI V-CIP Compliance Features
*   **Geolocation Tagging:** Mandatory capture of GPS coordinates to ensure the customer is in India.
*   **Liveness Check:** Prevents "presentation attacks" (using a photo/video of a person) by verifying the user is present in real-time.
*   **End-to-End Encryption:** All video and data streams are encrypted in transit via TLS (HTTPS).
*   **Concurrent Audit:** The "Staff Portal" allows an official to view the interaction in real-time (simulated in prototype).

### 6.2 Application Security
*   **HTTPS Enforcement:** The browser's `MediaDevices` API requires a Secure Context (HTTPS or localhost).
*   **CORS Policy:** The FastAPI backend implements `CORSMiddleware` to restrict API access to authorized frontend domains.
*   **Input Validation:** Pydantic models (`FaceMatchRequest`, `OCRRequest`) strictly validate all incoming JSON payloads, preventing injection attacks.

---

## 7. Scalability & Performance

### 7.1 Stateless Architecture
The backend is fully stateless. This means:
*   **Horizontal Scaling:** We can deploy N instances of the FastAPI container behind a Load Balancer (AWS ALB / Nginx).
*   **Fault Tolerance:** If one instance fails, others can take over immediately without losing session data (since session state is on the client).

### 7.2 Client-Side Offloading
*   **Image Compression:** Images are processed (resized/compressed) on the client before upload, reducing bandwidth usage.
*   **Preview Generation:** `FileReader` handles previews locally, saving server round-trips.

### 7.3 Asynchronous Processing
*   **Non-Blocking I/O:** FastAPI's `async def` endpoints allow the server to handle thousands of concurrent requests while waiting for slow operations (like OCR) to complete.
*   **WebSocket Efficiency:** The persistent WebSocket connection for face detection has much lower overhead than repeated HTTP POST requests.
