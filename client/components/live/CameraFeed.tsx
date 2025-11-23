import { useEffect, useRef, useState } from "react";
import { Loader2, X, Maximize2 } from "lucide-react";
import { VoiceIndicator } from "./VoiceIndicator";

interface CameraFeedProps {
    stream: MediaStream | null;
    isCameraReady: boolean;
    liveStep: string;
    isReviewing: boolean;
    lang: "en" | "hi";
    isFullscreen: boolean;
    onToggleFullscreen: () => void;
    isSpeaking: boolean;
    isListening: boolean;
}

export function CameraFeed({
    stream,
    isCameraReady,
    liveStep,
    isReviewing,
    lang,
    isFullscreen,
    onToggleFullscreen,
    isSpeaking,
    isListening
}: CameraFeedProps) {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (videoRef.current && stream) {
            videoRef.current.srcObject = stream;
        }
    }, [stream]);

    return (
        <div className={`relative bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10 ${isFullscreen ? "h-full w-full" : "aspect-video"}`}>
            <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
            />

            <VoiceIndicator isSpeaking={isSpeaking} isListening={isListening} />

            {!isCameraReady && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm">
                    <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
                    <p className="text-white text-sm font-medium">
                        {lang === "en" ? "Initializing Camera..." : "कैमरा शुरू कर रहे हैं..."}
                    </p>
                </div>
            )}

            {/* Face Detection Overlay Guide */}
            {isCameraReady && liveStep === "selfie-capture" && !isReviewing && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-64 h-80 border-2 border-primary/50 rounded-[3rem] animate-pulse-glow relative shadow-[0_0_100px_rgba(59,130,246,0.2)]">
                        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap border border-white/10">
                            {lang === "en" ? "Position your face here" : "अपना चेहरा यहाँ रखें"}
                        </div>
                        {/* Corner Markers */}
                        <div className="absolute top-8 left-8 w-4 h-4 border-t-2 border-l-2 border-white/50 rounded-tl-lg" />
                        <div className="absolute top-8 right-8 w-4 h-4 border-t-2 border-r-2 border-white/50 rounded-tr-lg" />
                        <div className="absolute bottom-8 left-8 w-4 h-4 border-b-2 border-l-2 border-white/50 rounded-bl-lg" />
                        <div className="absolute bottom-8 right-8 w-4 h-4 border-b-2 border-r-2 border-white/50 rounded-br-lg" />
                    </div>
                </div>
            )}

            {/* Document Guide Overlay */}
            {isCameraReady && (liveStep === "aadhaar-front" || liveStep === "aadhaar-back") && !isReviewing && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-96 h-60 border-2 border-secondary/50 rounded-xl animate-pulse-glow relative bg-white/5 backdrop-blur-[1px]">
                        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap border border-white/10">
                            {lang === "en" ? "Hold document steady" : "दस्तावेज़ स्थिर रखें"}
                        </div>
                        <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-white/80 rounded-tl-lg" />
                        <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-white/80 rounded-tr-lg" />
                        <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-white/80 rounded-bl-lg" />
                        <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-white/80 rounded-br-lg" />
                    </div>
                </div>
            )}

            {isFullscreen && (
                <button
                    onClick={onToggleFullscreen}
                    className="absolute top-4 right-4 z-50 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-all hover:scale-110 backdrop-blur-md border border-white/10"
                >
                    <X className="w-5 h-5" />
                </button>
            )}
        </div>
    );
}
