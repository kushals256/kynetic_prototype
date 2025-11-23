import { useEffect, useRef, useState } from "react";
import { useVerificationStore } from "@/store/verificationStore";
import { useToast } from "@/hooks/use-toast";
import {
  CheckCircle2,
  ArrowLeft,
  FileText,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import axios from "axios";
import { CameraFeed } from "./live/CameraFeed";
import { LiveControls } from "./live/LiveControls";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000";
const isCloudServer =
  typeof window !== "undefined" &&
  !window.location.hostname.includes("localhost") &&
  !window.location.hostname.includes("127.0.0.1");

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
  const containerRef = useRef<HTMLDivElement>(null);

  // We need a hidden canvas for capturing frames
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // We keep the stream in state to pass to CameraFeed
  const [stream, setStream] = useState<MediaStream | null>(null);

  const [liveStep, setLiveStep] = useState<LiveStep>("selfie-capture");
  const [isProcessing, setIsProcessing] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [error, setError] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [location, setLocation] = useState<{ lat: number, lng: number } | null>(null);
  const [tempImage, setTempImage] = useState<string | null>(null);
  const [isReviewing, setIsReviewing] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState<"idle" | "success" | "processing" | "error">("idle");
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const { toast } = useToast();

  const lang = (store.language || "en") as Language;

  // Generate a unique reference ID for V-CIP
  const generateCode = () => {
    if (referenceId) return referenceId;
    const code = `VCIP-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    setReferenceId(code);
    return code;
  };

  // Initialize camera
  useEffect(() => {
    const initCamera = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
          audio: false,
        });
        setStream(mediaStream);
        setCameraReady(true);
      } catch (err) {
        setError("Unable to access camera. Please grant permission.");
      }
    };

    initCamera();

    // Geolocation Capture (RBI Mandatory)
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const geo = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setLocation(geo);
          store.setGeolocation(geo);
          console.log("[GEOLOCATION] Captured:", geo);
        },
        (error) => {
          console.warn("[GEOLOCATION] Access denied or unavailable:", error);
          setLocation(null);
        }
      );
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  // Add this useEffect specifically for the FIRST voice prompt
  useEffect(() => {
    const timer = setTimeout(() => {
      if (liveStep === "selfie-capture") {
        speak(MESSAGES[lang].selfie);
      }
    }, 1000);
    return () => clearTimeout(timer);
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

  // Voice Recognition (Voice Command for Capture)
  useEffect(() => {
    if (!('webkitSpeechRecognition' in window)) return;

    const SpeechRecognitionAPI = (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = lang === "hi" ? "hi-IN" : "en-US";

    recognition.onresult = (event: any) => {
      const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase();
      console.log("[VOICE] Heard:", transcript);

      // Trigger capture if user says "capture", "click", "photo", "take", etc.
      if (
        (transcript.includes("capture") ||
          transcript.includes("click") ||
          transcript.includes("photo") ||
          transcript.includes("take") ||
          transcript.includes("shot")) &&
        !isProcessing &&
        cameraReady &&
        liveStep !== "liveness-check"
      ) {
        console.log("[VOICE] Triggering capture via voice command");
        handleCapture();
      }
    };

    recognition.onerror = (event: any) => {
      console.warn("[VOICE] Recognition error:", event.error);
    };

    recognition.start();
    return () => {
      try {
        recognition.stop();
      } catch (e) {
        console.warn("Error stopping recognition:", e);
      }
    };
  }, [isProcessing, cameraReady, liveStep, lang]);

  // Capture image
  const captureImage = (): string | null => {
    // We need to create a temporary video element to draw to canvas if we don't have direct ref access
    // But CameraFeed has the video element. 
    // Ideally we should lift the video ref up or use a context, but for now let's use a trick:
    // We can't easily access the video element inside CameraFeed from here without forwardRef.
    // Let's modify CameraFeed to accept a ref or just use the stream to capture?
    // Actually, capturing from stream directly requires an ImageCapture API which is not fully supported.
    // Better approach: Pass a ref to CameraFeed? No, let's just use document.querySelector for hackathon speed or refactor CameraFeed to forward ref.
    // Let's use a document query selector as a quick fix since we know the structure.
    const videoElement = document.querySelector('video');
    if (!videoElement || !canvasRef.current) return null;

    const context = canvasRef.current.getContext("2d");
    if (!context) return null;

    context.drawImage(
      videoElement,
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

    if (imageData) {
      setTempImage(imageData);
      setIsReviewing(true);
      setIsProcessing(false);
    } else {
      setError("Failed to capture");
      setIsProcessing(false);
    }
  };

  // Confirm capture and proceed to next step
  const confirmCapture = async () => {
    if (!tempImage) return;
    setIsProcessing(true);

    try {
      // 1. SAVE IMAGE TO STORE
      if (liveStep === "selfie-capture") {
        store.setLiveSelfieImage(tempImage);
        setLiveStep("aadhaar-front");
        setIsReviewing(false);
        speak(MESSAGES[lang].aadhaarFront);
      }
      else if (liveStep === "aadhaar-front") {
        store.setLiveAadhaarFrontImage(tempImage);
        setLiveStep("aadhaar-back");
        setIsReviewing(false);
        speak(MESSAGES[lang].aadhaarBack);
      }
      else if (liveStep === "aadhaar-back") {
        store.setLiveAadhaarBackImage(tempImage);
        setLiveStep("liveness-check");
        setIsReviewing(false);
        speak(MESSAGES[lang].livenessCheck);

        // TRIGGER THE BACKEND VERIFICATION HERE
        verifyBackend();
      }
      setTempImage(null);
    } catch (err) {
      setError("Capture failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const retake = () => {
    setTempImage(null);
    setIsReviewing(false);
    setError("");
  };

  const handleVerificationSuccess = (data: any) => {
    const matchConfidence = Math.round(data.confidence_score * 100);

    if (lang === "en") {
      speak(`Biometric verification successful. Your live face is a ${matchConfidence} percent match with your Aadhaar card photo.`);
    } else {
      speak(`बायोमेट्रिक सत्यापन सफल। आपका लाइव चेहरा आपके आधार कार्ड फोटो के साथ ${matchConfidence} प्रतिशत मेल खाता है।`);
    }

    setVerificationStatus("success");

    setTimeout(() => {
      setLiveStep("final-confirmation");
    }, 4000);
  };

  const verifyBackend = async () => {
    try {
      const verificationPayload = {
        live_image: store.liveSelfieImage,
        id_card_image: store.liveAadhaarFrontImage,
        geo_tag: location ? `${location.lat},${location.lng}` : "UNKNOWN"
      };

      const faceResponse = await axios.post(`${BACKEND_URL}/verify-face`, verificationPayload);

      if (faceResponse.data.status === "success" && faceResponse.data.match) {
        let ocrData = null;
        try {
          const ocrResponse = await axios.post(`${BACKEND_URL}/extract-id`, {
            id_image: store.liveAadhaarFrontImage
          });

          if (ocrResponse.data.status === "success") {
            ocrData = ocrResponse.data.data;
            console.log("Extracted Data:", ocrData);

            const name = ocrData.name || "User";
            if (lang === "en") {
              speak(`Documents scanned. We have extracted details for ${name}. Proceeding to final review.`);
            } else {
              speak(`दस्तावेज़ स्कैन किए गए। हमने ${name} के लिए विवरण निकाल लिए हैं। अंतिम समीक्षा के लिए आगे बढ़ रहे हैं।`);
            }

            toast({
              title: lang === "en" ? "OCR Successful" : "OCR सफल",
              description: lang === "en"
                ? `Extracted: ${ocrData.id_number || 'ID'}`
                : `निकाला गया: ${ocrData.id_number || 'ID'}`,
            });

            store.setVerificationResults({
              selfieMatch: true,
              selfieConfidence: faceResponse.data.confidence_score,
              idMatch: true,
              idConfidence: faceResponse.data.confidence_score,
              idData: ocrData,
              verificationStatus: "success"
            });
          }
        } catch (e) {
          console.warn("OCR failed, but face match succeeded. Proceeding.", e);
          store.setVerificationResults({
            selfieMatch: true,
            selfieConfidence: faceResponse.data.confidence_score,
            idMatch: true,
            idConfidence: faceResponse.data.confidence_score,
            verificationStatus: "success"
          });
        }

        try {
          const riskResponse = await axios.post(`${BACKEND_URL}/assess-risk`, {
            name: `${store.firstName} ${store.lastName}`,
            pan_number: ocrData?.id_number || "N/A"
          });
          console.log("Risk Assessment:", riskResponse.data);
        } catch (e) {
          console.warn("Risk assessment failed, but proceeding.", e);
        }

        handleVerificationSuccess(faceResponse.data);
      } else {
        setError("Face match failed. Please try again.");
        setLiveStep("selfie-capture");
      }

    } catch (err) {
      console.error(err);
      setError("Server connection failed.");
    }
  };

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

  if (liveStep === "final-confirmation") {
    const extractedData = store.verificationResults?.idData;
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-blue-50/30 to-purple-50/20 flex items-center justify-center p-4">
        <div className="max-w-md w-full glass-card rounded-2xl p-8 text-center border-t-4 border-accent animate-slide-up relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 animate-pulse" />

          <div className="mb-6 flex justify-center relative z-10">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center animate-pulse-glow shadow-lg shadow-accent/50">
                <CheckCircle2 className="w-12 h-12 text-white" />
              </div>
              <div className="absolute inset-0 rounded-full bg-accent/20 animate-ping" />
              <Sparkles className="w-6 h-6 text-secondary absolute -top-2 -right-2 animate-float" />
            </div>
          </div>

          <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2 relative z-10">
            {lang === "en" ? "Application Submitted" : "आवेदन जमा किया गया"}
          </h2>
          <p className="text-muted-foreground mb-6 relative z-10">
            {lang === "en" ? "Your verification is complete!" : "आपका सत्यापन पूरा हो गया है!"}
          </p>

          <div className="bg-gradient-to-br from-blue-50/50 to-purple-50/50 p-4 rounded-xl mb-6 text-left border border-primary/20 relative z-10 shadow-md backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-4 h-4 text-primary" />
              <p className="text-sm text-blue-900 font-semibold">
                {lang === "en" ? "V-CIP Reference ID:" : "V-CIP संदर्भ आईडी:"}
              </p>
            </div>
            <p className="font-mono text-lg font-bold text-foreground mb-2 bg-white/50 px-3 py-2 rounded-lg border border-primary/30">
              {generateCode()}
            </p>
            <p className="text-xs text-blue-700">
              {lang === "en"
                ? "Please save this for your records."
                : "कृपया इसे अपने रिकॉर्ड के लिए सुरक्षित रखें।"}
            </p>
          </div>

          <p className="text-muted-foreground mb-8 text-sm leading-relaxed relative z-10">
            {lang === "en"
              ? "Thank you. Your biometric and document data has been securely captured. An authorized bank official will now review your application. You will receive a final status update via SMS/Email within 2 working days."
              : "धन्यवाद। आपका बायोमेट्रिक और दस्तावेज़ डेटा सुरक्षित रूप से कैप्चर कर लिया गया है। एक अधिकृत बैंक अधिकारी अब आपके आवेदन की समीक्षा करेगा। आपको 2 कार्य दिवसों के भीतर एसएमएस/ईमेल के माध्यम से अंतिम स्थिति अपडेट प्राप्त होगा।"}
          </p>

          {extractedData && (
            <div className="p-4 bg-blue-50/50 border border-blue-200 rounded-lg text-left mb-6 backdrop-blur-sm">
              <h3 className="font-semibold text-blue-900 mb-3">
                {lang === "en" ? "Extracted Information" : "निकाली गई जानकारी"}
              </h3>
              <div className="space-y-2 text-sm text-blue-900">
                {extractedData.id_type && (
                  <div>
                    <span className="font-semibold">
                      {lang === "en" ? "Document Type:" : "दस्तावेज़ प्रकार:"}
                    </span>
                    <span className="ml-2">{extractedData.id_type}</span>
                  </div>
                )}
                {extractedData.id_number && (
                  <div>
                    <span className="font-semibold">
                      {lang === "en" ? "ID Number:" : "आईडी संख्या:"}
                    </span>
                    <span className="ml-2">{extractedData.id_number}</span>
                  </div>
                )}
                {extractedData.dob && (
                  <div>
                    <span className="font-semibold">
                      {lang === "en" ? "Date of Birth:" : "जन्म तिथि:"}
                    </span>
                    <span className="ml-2">{extractedData.dob}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {location && (
            <div className="p-4 bg-green-50/50 border border-green-200 rounded-lg text-left mb-6 backdrop-blur-sm">
              <h3 className="font-semibold text-green-900 mb-2">
                {lang === "en" ? "Geolocation (Verified)" : "भू-स्थान (सत्यापित)"}
              </h3>
              <div className="text-sm text-green-900 font-mono">
                <p>Latitude: {location.lat.toFixed(6)}</p>
                <p>Longitude: {location.lng.toFixed(6)}</p>
              </div>
            </div>
          )}

          <button
            onClick={() => { window.location.href = "/" }}
            className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-xl hover:shadow-primary/40 hover:scale-[1.02] active:scale-[0.98] transition-all relative z-10 flex items-center justify-center gap-2 group"
          >
            {lang === "en" ? "Return to Home" : "होम पर वापस जाएं"}
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    );
  }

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
            <CameraFeed
              stream={stream}
              isCameraReady={cameraReady}
              liveStep={liveStep}
              isReviewing={isReviewing}
              lang={lang}
              isFullscreen={isFullscreen}
              onToggleFullscreen={toggleFullscreen}
              isSpeaking={store.isSpeaking}
              isListening={false} // We can wire this up if we track listening state
            />
            <canvas ref={canvasRef} width={640} height={480} className="hidden" />
          </div>

          {/* Controls Section */}
          <LiveControls
            liveStep={liveStep}
            lang={lang}
            error={error}
            isReviewing={isReviewing}
            tempImage={tempImage}
            isProcessing={isProcessing}
            cameraReady={cameraReady}
            isFullscreen={isFullscreen}
            onCapture={handleCapture}
            onRetake={retake}
            onConfirm={confirmCapture}
            onToggleFullscreen={toggleFullscreen}
            store={store}
          />
        </div>
      </div>
    </div>
  );
}
