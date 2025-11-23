import { Mic, MicOff } from "lucide-react";

interface VoiceIndicatorProps {
    isSpeaking: boolean;
    isListening: boolean;
}

export function VoiceIndicator({ isSpeaking, isListening }: VoiceIndicatorProps) {
    if (!isSpeaking && !isListening) return null;

    return (
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
            {isSpeaking && (
                <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/90 backdrop-blur-md rounded-full text-white text-xs font-medium animate-fade-in-down shadow-lg">
                    <div className="flex gap-1 h-3 items-center">
                        <div className="w-1 bg-white rounded-full animate-music-bar-1 h-2"></div>
                        <div className="w-1 bg-white rounded-full animate-music-bar-2 h-3"></div>
                        <div className="w-1 bg-white rounded-full animate-music-bar-3 h-1"></div>
                    </div>
                    Speaking...
                </div>
            )}

            {isListening && (
                <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500/90 backdrop-blur-md rounded-full text-white text-xs font-medium animate-fade-in-down shadow-lg">
                    <Mic className="w-3 h-3 animate-pulse" />
                    Listening...
                </div>
            )}
        </div>
    );
}
