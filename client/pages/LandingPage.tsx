import { useNavigate } from "react-router-dom";
import { Shield, ChevronRight, Sparkles, Lock, Zap, Globe } from "lucide-react";
import { useVerificationStore } from "@/store/verificationStore";

export default function LandingPage() {
    const navigate = useNavigate();
    const setLanguage = useVerificationStore((state) => state.setLanguage);

    const handleStart = () => {
        navigate("/kyc");
    };

    return (
        <div className="min-h-screen bg-[url('https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2832&auto=format&fit=crop')] bg-cover bg-center relative overflow-hidden">
            {/* Overlay */}
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 h-screen flex flex-col justify-center items-center text-center">

                {/* Hero Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-md mb-8 animate-fade-in-down">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-primary">Next-Gen Video KYC Solution</span>
                </div>

                {/* Main Title */}
                <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-purple-500 to-secondary bg-clip-text text-transparent animate-gradient tracking-tight">
                    Secure Identity <br /> Verification
                </h1>

                {/* Subtitle */}
                <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mb-12 animate-fade-in-up delay-100">
                    RBI-Compliant, AI-Powered, and Frictionless. Verify your identity in minutes from anywhere.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-200">
                    <button
                        onClick={handleStart}
                        className="px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-bold text-lg shadow-lg hover:shadow-primary/25 transition-all hover:-translate-y-1 flex items-center justify-center gap-2 group"
                    >
                        Start Verification
                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <button
                        onClick={() => navigate("/staff-portal")}
                        className="px-8 py-4 bg-card/50 hover:bg-card/80 text-foreground border border-border/50 backdrop-blur-md rounded-xl font-bold text-lg transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
                    >
                        <Lock className="w-5 h-5" />
                        Bank Official Login
                    </button>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-5xl w-full animate-fade-in-up delay-300">
                    <div className="p-6 rounded-2xl bg-card/30 border border-white/10 backdrop-blur-md hover:bg-card/40 transition-colors text-left">
                        <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4">
                            <Shield className="w-6 h-6 text-blue-500" />
                        </div>
                        <h3 className="text-lg font-bold mb-2">Bank-Grade Security</h3>
                        <p className="text-sm text-muted-foreground">End-to-end encryption and RBI compliant infrastructure ensuring your data is safe.</p>
                    </div>

                    <div className="p-6 rounded-2xl bg-card/30 border border-white/10 backdrop-blur-md hover:bg-card/40 transition-colors text-left">
                        <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4">
                            <Zap className="w-6 h-6 text-purple-500" />
                        </div>
                        <h3 className="text-lg font-bold mb-2">AI-Powered Speed</h3>
                        <p className="text-sm text-muted-foreground">Automated document extraction and face matching for lightning fast verification.</p>
                    </div>

                    <div className="p-6 rounded-2xl bg-card/30 border border-white/10 backdrop-blur-md hover:bg-card/40 transition-colors text-left">
                        <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center mb-4">
                            <Globe className="w-6 h-6 text-green-500" />
                        </div>
                        <h3 className="text-lg font-bold mb-2">Multilingual Support</h3>
                        <p className="text-sm text-muted-foreground">Full support for English and Hindi to serve a wider audience across India.</p>
                    </div>
                </div>

                {/* Language Toggle (Floating) */}
                <div className="absolute top-6 right-6 z-50">
                    <button
                        onClick={() => setLanguage(useVerificationStore.getState().language === "en" ? "hi" : "en")}
                        className="px-4 py-2 rounded-full bg-background/50 backdrop-blur-md border border-border hover:bg-background/80 transition-all text-sm font-medium"
                    >
                        Switch to {useVerificationStore.getState().language === "en" ? "हिंदी" : "English"}
                    </button>
                </div>
            </div>
        </div>
    );
}
