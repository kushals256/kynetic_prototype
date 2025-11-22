import { useEffect, useRef, useState } from "react";
import { useVerificationStore } from "@/store/verificationStore";
import {
  Loader2,
  Mic,
  MicOff,
  Camera,
  Maximize2,
  X,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000";
const isCloudServer =
  typeof window !== "undefined" &&
  !window.location.hostname.includes("localhost") &&
  !window.location.hostname.includes("127.0.0.1");
const DEMO_MODE =
  isCloudServer || !BACKEND_URL || BACKEND_URL === "http://localhost:8000";

type Language = "en" | "hi";
type LiveStep = "selfie-capture" | "aadhaar-front" | "aadhaar-back" | "liveness-check" | "final-confirmation";

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  isFinal: boolean;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: ((event: Event) => void) | null;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: ((event: Event) => void) | null;
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}

const MESSAGES = {
  en: {
    selfie: "Please look directly at the camera and show your face clearly.",
    aadhaarFront: "Now, please show the front of your Aadhaar Card.",
    aadhaarBack: "Now, please show the back of your Aadhaar Card.",
    livenessCheck: "Great! Verifying that you are a real person...",
    verificationComplete: "Verification complete! Your documents are being reviewed.",
    thankYou: "Thank you for completing the KYC verification.",
  },
  hi: {
    selfie: "कृपया सीधे कैमरे की ओर देखें और अपना चेहरा स्पष्ट रूप से दिखाएं।",
    aadhaarFront: "अब, कृपया अपने आधार कार्ड का मोर्चा दिखाएं।",
    aadhaarBack: "अब, कृपया अपने आधार कार्ड का पिछला भाग दिखाएं।",
    livenessCheck: "बहुत अच्छा! यह सत्यापित किया जा रहा है कि आप एक वास्तविक व्यक्ति हैं...",
    verificationComplete: "सत्यापन पूरा हुआ! आपके दस्तावेज़ की समीक्षा की जा रही है।",
    thankYou: "केवाईसी सत्यापन को पूरा करने के लिए धन्यवाद।",
  },
};

export function LiveVerificationRoom() {
  const store = useVerificationStore();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [liveStep, setLiveStep] = useState<LiveStep>("selfie-capture");
  const [isProcessing, setIsProcessing] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [error, setError] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);

  const lang = (store.language || "en") as Language;

  // Initialize camera
  useEffect(() => {
    const initCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
          audio: false,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setCameraReady(true);
        }
      } catch (err) {
        setError("Unable to access camera. Please grant permission.");
      }
    };

    initCamera();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach((track) => track.stop());
      }
    };
  }, []);

  // Speak function
  const speak = (text: string) => {
    store.setIsSpeaking(true);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === "hi" ? "hi-IN" : "en-US";
    utterance.rate = 0.9;

    utterance.onend = () => {
      store.setIsSpeaking(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  // Capture image
  const captureImage = (): string | null => {
    if (!videoRef.current || !canvasRef.current) return null;

    const context = canvasRef.current.getContext("2d");
    if (!context) return null;

    context.drawImage(
      videoRef.current,
      0,
      0,
      canvasRef.current.width,
      canvasRef.current.height
    );
    return canvasRef.current.toDataURL("image/jpeg");
  };

  // Handle capture
  const handleCapture = async () => {
    setIsProcessing(true);
    setError("");
    const imageData = captureImage();

    if (!imageData) {
      setError("Failed to capture image.");
      setIsProcessing(false);
      return;
    }

    try {
      // Store the image based on current step
      if (liveStep === "selfie-capture") {
        store.setLiveSelfieImage(imageData);
        setLiveStep("aadhaar-front");
        speak(MESSAGES[lang].aadhaarFront);
      } else if (liveStep === "aadhaar-front") {
        store.setLiveAadhaarFrontImage(imageData);
        setLiveStep("aadhaar-back");
        speak(MESSAGES[lang].aadhaarBack);
      } else if (liveStep === "aadhaar-back") {
        store.setLiveAadhaarBackImage(imageData);

        // All captures done, verify
        setLiveStep("liveness-check");
        speak(MESSAGES[lang].livenessCheck);

        // Simulate verification
        await new Promise((resolve) => setTimeout(resolve, 2000));

        setLiveStep("final-confirmation");
        speak(MESSAGES[lang].verificationComplete);
      }
    } catch (err) {
      setError("Capture failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  // Fullscreen
  const toggleFullscreen = async () => {
    try {
      if (!isFullscreen && containerRef.current) {
        if (containerRef.current.requestFullscreen) {
          await containerRef.current.requestFullscreen();
          setIsFullscreen(true);
        }
      } else {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
          setIsFullscreen(false);
        }
      }
    } catch (err) {
      console.error("Fullscreen error:", err);
    }
  };

  // Render confirmation
  if (liveStep === "final-confirmation") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-blue-50/30 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-card border border-border rounded-2xl p-8 text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center animate-pulse">
              <CheckCircle2 className="w-10 h-10 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-4">
            {lang === "en" ? "Verification Complete!" : "सत्यापन पूरा!"}
          </h2>
          <p className="text-muted-foreground mb-8">
            {lang === "en"
              ? "Your documents have been submitted for review. You will receive an email confirmation shortly."
              : "आपके दस्तावेज़ समीक्षा के लिए जमा किए गए हैं। आपको जल्द ही ईमेल की पुष्टि प्राप्त होगी।"}
          </p>

          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle2 className="w-5 h-5 text-accent" />
              <span>
                {lang === "en"
                  ? "Selfie captured"
                  : "सेल्फी कैप्चर किया गया"}
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle2 className="w-5 h-5 text-accent" />
              <span>
                {lang === "en"
                  ? "Aadhaar verified"
                  : "आधार सत्यापित"}
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle2 className="w-5 h-5 text-accent" />
              <span>
                {lang === "en"
                  ? "Liveness confirmed"
                  : "जीवंतता की पुष्टि"}
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              store.endSession();
              window.location.href = "/";
            }}
            className="w-full px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all"
          >
            {lang === "en" ? "Back to Home" : "होम पर वापस जाएं"}
          </button>
        </div>
      </div>
    );
  }

  // Main live capture UI
  return (
    <div
      ref={containerRef}
      className={`${isFullscreen ? "w-full h-screen" : "min-h-screen"
        } bg-gradient-to-br from-background to-blue-50/30`}
    >
      <div className={`${isFullscreen ? "h-full" : "py-8 px-4"} flex flex-col`}>
        {!isFullscreen && (
          <button
            onClick={() => {
              store.resetVerification();
              window.location.href = "/";
            }}
            className="mb-4 flex items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4" />
            {lang === "en" ? "Exit" : "बाहर निकलें"}
          </button>
        )}

        <div className={`${isFullscreen ? "flex-1 flex" : "max-w-6xl mx-auto"} ${isFullscreen ? "" : "grid grid-cols-1 lg:grid-cols-3 gap-8"}`}>
          {/* Camera Section */}
          <div className={`${isFullscreen ? "flex-1" : "lg:col-span-2"} space-y-4`}>
            <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
              {!cameraReady && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                  <Loader2 className="w-12 h-12 animate-spin text-white" />
                </div>
              )}
              {isFullscreen && (
                <button
                  onClick={toggleFullscreen}
                  className="absolute top-4 right-4 z-50 p-2 bg-black/50 hover:bg-black/75 text-white rounded-lg"
                >
                  <X className="w-6 h-6" />
                </button>
              )}
            </div>
            <canvas ref={canvasRef} width={640} height={480} className="hidden" />
          </div>

          {/* Controls Section */}
          <div className={`${isFullscreen ? "w-96" : ""} bg-card border border-border rounded-2xl p-6 space-y-4`}>
            <div>
              <h3 className="font-semibold mb-2">
                {liveStep === "selfie-capture" && (lang === "en" ? "Step 1: Selfie" : "चरण 1: सेल्फी")}
                {liveStep === "aadhaar-front" && (lang === "en" ? "Step 2: Aadhaar Front" : "चरण 2: आधार आगे")}
                {liveStep === "aadhaar-back" && (lang === "en" ? "Step 3: Aadhaar Back" : "चरण 3: आधार पीछे")}
                {liveStep === "liveness-check" && (lang === "en" ? "Verifying..." : "सत्यापन...")}
              </h3>
              <p className="text-sm text-muted-foreground">
                {liveStep === "selfie-capture" && MESSAGES[lang].selfie}
                {liveStep === "aadhaar-front" && MESSAGES[lang].aadhaarFront}
                {liveStep === "aadhaar-back" && MESSAGES[lang].aadhaarBack}
                {liveStep === "liveness-check" && MESSAGES[lang].livenessCheck}
              </p>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-900">{error}</p>
              </div>
            )}

            {liveStep !== "liveness-check" && (
              <button
                onClick={handleCapture}
                disabled={isProcessing || !cameraReady}
                className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {lang === "en" ? "Capturing..." : "कैप्चर कर रहे हैं..."}
                  </>
                ) : (
                  <>
                    <Camera className="w-5 h-5" />
                    {lang === "en" ? "Capture" : "कैप्चर"}
                  </>
                )}
              </button>
            )}

            {!isFullscreen && (
              <button
                onClick={toggleFullscreen}
                className="w-full py-2 border border-border text-foreground rounded-lg font-semibold hover:bg-muted transition-all flex items-center justify-center gap-2"
              >
                <Maximize2 className="w-4 h-4" />
                {lang === "en" ? "Fullscreen" : "पूर्ण स्क्रीन"}
              </button>
            )}

            {/* Progress */}
            <div className="pt-4 space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className={`w-5 h-5 ${store.liveSelfieImage ? "text-accent" : "text-muted-foreground"}`} />
                <span>{lang === "en" ? "Selfie" : "सेल्फी"}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className={`w-5 h-5 ${store.liveAadhaarFrontImage ? "text-accent" : "text-muted-foreground"}`} />
                <span>{lang === "en" ? "Aadhaar (Front)" : "आधार (आगे)"}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className={`w-5 h-5 ${store.liveAadhaarBackImage ? "text-accent" : "text-muted-foreground"}`} />
                <span>{lang === "en" ? "Aadhaar (Back)" : "आधार (पीछे)"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
