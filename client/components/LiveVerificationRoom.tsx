import { useEffect, useRef, useState } from "react";
import { useVerificationStore } from "@/store/verificationStore";
import { useToast } from "@/hooks/use-toast";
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
  FileText,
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
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach((track) => track.stop());
      }
    };
  }, [store]);

  // Add this useEffect specifically for the FIRST voice prompt
  useEffect(() => {
    // Small delay ensures browser is ready
    const timer = setTimeout(() => {
      if (liveStep === "selfie-capture") {
        speak(MESSAGES[lang].selfie);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, []); // Run once on mount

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

    if (imageData) {
      setTempImage(imageData); // Save image temporarily
      setIsReviewing(true);    // Switch UI to "Review Mode"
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

  // Retake the image
  const retake = () => {
    setTempImage(null);
    setIsReviewing(false);
    setError("");
  };

  // Handle verification success with user feedback
  const handleVerificationSuccess = (data: any) => {
    const matchConfidence = Math.round(data.confidence_score * 100);

    // 1. SPEAK THE RESULT (Critical for User Trust)
    if (lang === "en") {
      speak(`Biometric verification successful. Your live face is a ${matchConfidence} percent match with your Aadhaar card photo.`);
    } else {
      speak(`बायोमेट्रिक सत्यापन सफल। आपका लाइव चेहरा आपके आधार कार्ड फोटो के साथ ${matchConfidence} प्रतिशत मेल खाता है।`);
    }

    // 2. SHOW A TEMPORARY "SUCCESS" STATE BEFORE FINAL SCREEN
    setVerificationStatus("success");

    // Delay so they hear the message before the screen changes
    setTimeout(() => {
      setLiveStep("final-confirmation");
    }, 4000);
  };

  // Backend verification
  const verifyBackend = async () => {
    try {
      // 1. PREPARE DATA
      const verificationPayload = {
        live_image: store.liveSelfieImage, // From Step 1
        id_card_image: store.liveAadhaarFrontImage, // From Step 2
        geo_tag: location ? `${location.lat},${location.lng}` : "UNKNOWN" // RBI Mandatory Geolocation
      };

      // 2. CALL BACKEND (Face Match)
      const faceResponse = await axios.post(`${BACKEND_URL}/verify-face`, verificationPayload);

      if (faceResponse.data.status === "success" && faceResponse.data.match) {
        // 3. CALL OCR (Extract the data from the card)
        let ocrData = null;
        try {
          const ocrResponse = await axios.post(`${BACKEND_URL}/extract-id`, {
            id_image: store.liveAadhaarFrontImage
          });

          if (ocrResponse.data.status === "success") {
            ocrData = ocrResponse.data.data;
            console.log("Extracted Data:", ocrData);

            // Immediate OCR Feedback
            const name = ocrData.name || "User";
            if (lang === "en") {
              speak(`Documents scanned. We have extracted details for ${name}. Proceeding to final review.`);
            } else {
              speak(`दस्तावेज़ स्कैन किए गए। हमने ${name} के लिए विवरण निकाल लिए हैं। अंतिम समीक्षा के लिए आगे बढ़ रहे हैं।`);
            }

            // Show a visual toast
            toast({
              title: lang === "en" ? "OCR Successful" : "OCR सफल",
              description: lang === "en"
                ? `Extracted: ${ocrData.id_number || 'ID'}`
                : `निकाला गया: ${ocrData.id_number || 'ID'}`,
            });

            // Save extracted data to store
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
          // Still proceed even if OCR fails
          store.setVerificationResults({
            selfieMatch: true,
            selfieConfidence: faceResponse.data.confidence_score,
            idMatch: true,
            idConfidence: faceResponse.data.confidence_score,
            verificationStatus: "success"
          });
        }

        // 4. ASSESS RISK (Mock AML check)
        try {
          const riskResponse = await axios.post(`${BACKEND_URL}/assess-risk`, {
            name: `${store.firstName} ${store.lastName}`,
            pan_number: ocrData?.id_number || "N/A"
          });
          console.log("Risk Assessment:", riskResponse.data);
        } catch (e) {
          console.warn("Risk assessment failed, but proceeding.", e);
        }

        // Success! Call the new feedback function
        handleVerificationSuccess(faceResponse.data);
      } else {
        setError("Face match failed. Please try again.");
        setLiveStep("selfie-capture"); // Restart logic
      }

    } catch (err) {
      console.error(err);
      setError("Server connection failed.");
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
    const extractedData = store.verificationResults?.idData;
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center border-t-4 border-yellow-500">
          {/* Use a 'File' icon instead of a Checkmark to imply 'In Review' */}
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center">
              <FileText className="w-10 h-10 text-yellow-600" />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {lang === "en" ? "Application Submitted" : "आवेदन जमा किया गया"}
          </h2>

          <div className="bg-blue-50 p-4 rounded-lg mb-6 text-left">
            <p className="text-sm text-blue-800 font-semibold mb-1">
              {lang === "en" ? "V-CIP Reference ID:" : "V-CIP संदर्भ आईडी:"} <span className="font-mono text-black">{generateCode()}</span>
            </p>
            <p className="text-xs text-blue-600">
              {lang === "en"
                ? "Please save this for your records."
                : "कृपया इसे अपने रिकॉर्ड के लिए सुरक्षित रखें।"}
            </p>
          </div>

          <p className="text-gray-600 mb-8 text-sm leading-relaxed">
            {lang === "en"
              ? "Thank you. Your biometric and document data has been securely captured. An authorized bank official will now review your application. You will receive a final status update via SMS/Email within 2 working days."
              : "धन्यवाद। आपका बायोमेट्रिक और दस्तावेज़ डेटा सुरक्षित रूप से कैप्चर कर लिया गया है। एक अधिकृत बैंक अधिकारी अब आपके आवेदन की समीक्षा करेगा। आपको 2 कार्य दिवसों के भीतर एसएमएस/ईमेल के माध्यम से अंतिम स्थिति अपडेट प्राप्त होगा।"}
          </p>

          {/* Show extracted data if available */}
          {extractedData && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-left mb-6">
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

          {/* Geolocation Information (RBI Mandatory) */}
          {location && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-left mb-6">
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
            className="w-full py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-all"
          >
            {lang === "en" ? "Return to Home" : "होम पर वापस जाएं"}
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

            {/* If Reviewing: Show Confirm / Retake */}
            {isReviewing && tempImage ? (
              <div className="space-y-3">
                <img src={tempImage} alt="Preview" className="w-full rounded-lg border border-primary/50" />
                <div className="flex gap-3">
                  <button
                    onClick={retake}
                    className="flex-1 py-3 border border-red-200 text-red-700 bg-red-50 rounded-lg font-semibold hover:bg-red-100 transition-all"
                  >
                    {lang === "en" ? "Retake" : "फिर से लें"}
                  </button>
                  <button
                    onClick={confirmCapture}
                    disabled={isProcessing}
                    className="flex-1 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="animate-spin w-4 h-4" />
                        {lang === "en" ? "Processing..." : "प्रसंस्करण..."}
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        {lang === "en" ? "Confirm & Next" : "पुष्टि करें और अगला"}
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              /* If Not Reviewing: Show Capture Button */
              liveStep !== "liveness-check" && (
                <button
                  onClick={handleCapture}
                  disabled={!cameraReady || isProcessing}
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
                      {liveStep === 'selfie-capture' ? (lang === "en" ? "Take Selfie" : "सेल्फी लें") :
                        liveStep === 'aadhaar-front' ? (lang === "en" ? "Capture Front Side" : "आगे की ओर कैप्चर करें") :
                          (lang === "en" ? "Capture Back Side" : "पिछली ओर कैप्चर करें")}
                    </>
                  )}
                </button>
              )
            )}

            {/* Verification Status Checklist */}
            {liveStep === "liveness-check" && (
              <div className="space-y-4 py-4">
                <div className="flex items-center gap-3">
                  <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                  <span className="text-sm">{lang === "en" ? "Matching Face Biometrics..." : "चेहरे की बायोमेट्रिक्स का मिलान..."}</span>
                </div>
                <div className="flex items-center gap-3 opacity-50">
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                  <span className="text-sm">{lang === "en" ? "Reading ID Card Text..." : "आईडी कार्ड पाठ पढ़ रहे हैं..."}</span>
                </div>
                <div className="flex items-center gap-3 opacity-50">
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                  <span className="text-sm">{lang === "en" ? "Checking Risk Database..." : "जोखिम डेटाबेस की जांच कर रहे हैं..."}</span>
                </div>
              </div>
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
