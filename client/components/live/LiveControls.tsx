import { Camera, Loader2, CheckCircle2, X, Maximize2, CheckCircle, Sparkles } from "lucide-react";

interface LiveControlsProps {
    liveStep: string;
    lang: "en" | "hi";
    error: string;
    isReviewing: boolean;
    tempImage: string | null;
    isProcessing: boolean;
    cameraReady: boolean;
    isFullscreen: boolean;
    onCapture: () => void;
    onRetake: () => void;
    onConfirm: () => void;
    onToggleFullscreen: () => void;
    store: any;
}

const MESSAGES = {
    en: {
        selfie: "Please look directly at the camera and show your face clearly.",
        aadhaarFront: "Now, please show the front of your Aadhaar Card.",
        aadhaarBack: "Now, please show the back of your Aadhaar Card.",
        livenessCheck: "Great! Verifying that you are a real person...",
    },
    hi: {
        selfie: "कृपया सीधे कैमरे की ओर देखें और अपना चेहरा स्पष्ट रूप से दिखाएं।",
        aadhaarFront: "अब, कृपया अपने आधार कार्ड का मोर्चा दिखाएं।",
        aadhaarBack: "अब, कृपया अपने आधार कार्ड का पिछला भाग दिखाएं।",
        livenessCheck: "बहुत अच्छा! यह सत्यापित किया जा रहा है कि आप एक वास्तविक व्यक्ति हैं...",
    },
};

export function LiveControls({
    liveStep,
    lang,
    error,
    isReviewing,
    tempImage,
    isProcessing,
    cameraReady,
    isFullscreen,
    onCapture,
    onRetake,
    onConfirm,
    onToggleFullscreen,
    store
}: LiveControlsProps) {

    const getMessage = () => {
        switch (liveStep) {
            case "selfie-capture": return MESSAGES[lang].selfie;
            case "aadhaar-front": return MESSAGES[lang].aadhaarFront;
            case "aadhaar-back": return MESSAGES[lang].aadhaarBack;
            case "liveness-check": return MESSAGES[lang].livenessCheck;
            default: return "";
        }
    };

    const getStepTitle = () => {
        switch (liveStep) {
            case "selfie-capture": return lang === "en" ? "Step 1: Selfie" : "चरण 1: सेल्फी";
            case "aadhaar-front": return lang === "en" ? "Step 2: Aadhaar Front" : "चरण 2: आधार आगे";
            case "aadhaar-back": return lang === "en" ? "Step 3: Aadhaar Back" : "चरण 3: आधार पीछे";
            case "liveness-check": return lang === "en" ? "Verifying..." : "सत्यापन...";
            default: return "";
        }
    };

    return (
        <div className={`${isFullscreen ? "w-96" : ""} glass-card rounded-2xl p-6 space-y-6 flex flex-col h-full`}>
            <div>
                <h3 className="font-bold text-xl mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {getStepTitle()}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                    {getMessage()}
                </p>
            </div>

            {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg backdrop-blur-sm">
                    <p className="text-sm text-red-600 font-medium flex items-center gap-2">
                        <X className="w-4 h-4" /> {error}
                    </p>
                </div>
            )}

            <div className="flex-1 flex flex-col justify-end space-y-4">
                {/* If Reviewing: Show Confirm / Retake */}
                {isReviewing && tempImage ? (
                    <div className="space-y-4 animate-slide-up">
                        <div className="relative rounded-xl overflow-hidden border-2 border-primary/50 shadow-lg aspect-video bg-black">
                            <img src={tempImage} alt="Preview" className="w-full h-full object-contain" />
                            <div className="absolute top-2 right-2 bg-green-500/90 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 backdrop-blur-md shadow-sm">
                                <CheckCircle className="w-3 h-3" />
                                {lang === "en" ? "Captured" : "कैप्चर किया गया"}
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={onRetake}
                                className="flex-1 py-3 border border-border text-foreground rounded-xl font-semibold hover:bg-muted/50 transition-all flex items-center justify-center gap-2"
                            >
                                <X className="w-4 h-4" />
                                {lang === "en" ? "Retake" : "फिर से लें"}
                            </button>
                            <button
                                onClick={onConfirm}
                                disabled={isProcessing}
                                className="flex-1 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                {isProcessing ? (
                                    <>
                                        <Loader2 className="animate-spin w-4 h-4" />
                                        {lang === "en" ? "Processing..." : "प्रसंस्करण..."}
                                    </>
                                ) : (
                                    <>
                                        <CheckCircle2 className="w-4 h-4" />
                                        {lang === "en" ? "Confirm" : "पुष्टि करें"}
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                ) : (
                    /* If Not Reviewing: Show Capture Button */
                    liveStep !== "liveness-check" && (
                        <button
                            onClick={onCapture}
                            disabled={!cameraReady || isProcessing}
                            className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold text-lg hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all flex items-center justify-center gap-2 group relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                            {isProcessing ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin relative z-10" />
                                    <span className="relative z-10">{lang === "en" ? "Capturing..." : "कैप्चर कर रहे हैं..."}</span>
                                </>
                            ) : (
                                <>
                                    <Camera className="w-5 h-5 relative z-10 group-hover:scale-110 transition-transform" />
                                    <span className="relative z-10">
                                        {liveStep === 'selfie-capture' ? (lang === "en" ? "Take Selfie" : "सेल्फी लें") :
                                            liveStep === 'aadhaar-front' ? (lang === "en" ? "Capture Front" : "आगे की ओर कैप्चर करें") :
                                                (lang === "en" ? "Capture Back" : "पिछली ओर कैप्चर करें")}
                                    </span>
                                </>
                            )}
                        </button>
                    )
                )}

                {/* Verification Status Checklist */}
                {liveStep === "liveness-check" && (
                    <div className="space-y-3 py-2">
                        <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="relative">
                                    <Loader2 className="w-5 h-5 text-primary animate-spin" />
                                    <Sparkles className="w-3 h-3 text-secondary absolute -top-1 -right-1 animate-pulse" />
                                </div>
                                <span className="text-sm font-semibold text-foreground">
                                    {lang === "en" ? "Matching Face Biometrics..." : "चेहरे की बायोमेट्रिक्स का मिलान..."}
                                </span>
                            </div>
                            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full animate-shimmer w-[75%]" />
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-border/50">
                            <div className="w-4 h-4 rounded-full border-2 border-accent flex items-center justify-center">
                                <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                            </div>
                            <span className="text-xs text-muted-foreground font-medium">
                                {lang === "en" ? "Reading ID Card Text..." : "आईडी कार्ड पाठ पढ़ रहे हैं..."}
                            </span>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-border/50">
                            <div className="w-4 h-4 rounded-full border-2 border-accent flex items-center justify-center">
                                <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                            </div>
                            <span className="text-xs text-muted-foreground font-medium">
                                {lang === "en" ? "Checking Risk Database..." : "जोखिम डेटाबेस की जांच कर रहे हैं..."}
                            </span>
                        </div>
                    </div>
                )}

                {!isFullscreen && (
                    <button
                        onClick={onToggleFullscreen}
                        className="w-full py-2.5 border border-border text-muted-foreground hover:text-foreground rounded-lg font-medium hover:bg-muted/50 transition-all flex items-center justify-center gap-2 text-sm"
                    >
                        <Maximize2 className="w-4 h-4" />
                        {lang === "en" ? "Fullscreen Mode" : "पूर्ण स्क्रीन मोड"}
                    </button>
                )}

                {/* Progress Indicators */}
                <div className="pt-2 flex justify-between px-2">
                    <div className={`flex flex-col items-center gap-1 transition-colors ${store.liveSelfieImage ? "text-primary" : "text-muted-foreground/50"}`}>
                        <CheckCircle2 className="w-5 h-5" />
                        <span className="text-[10px] font-medium uppercase tracking-wider">Selfie</span>
                    </div>
                    <div className="w-full h-px bg-border mt-2.5 mx-2" />
                    <div className={`flex flex-col items-center gap-1 transition-colors ${store.liveAadhaarFrontImage ? "text-primary" : "text-muted-foreground/50"}`}>
                        <CheckCircle2 className="w-5 h-5" />
                        <span className="text-[10px] font-medium uppercase tracking-wider">Front</span>
                    </div>
                    <div className="w-full h-px bg-border mt-2.5 mx-2" />
                    <div className={`flex flex-col items-center gap-1 transition-colors ${store.liveAadhaarBackImage ? "text-primary" : "text-muted-foreground/50"}`}>
                        <CheckCircle2 className="w-5 h-5" />
                        <span className="text-[10px] font-medium uppercase tracking-wider">Back</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
