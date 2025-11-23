import { Shield, Sparkles, Zap, CheckCircle2, AlertCircle, ChevronRight, FileText, Lock } from "lucide-react";
import { useVerificationStore } from "@/store/verificationStore";
import { ProgressBar } from "@/components/ProgressBar";

type Language = "en" | "hi";

export function ConsentStep() {
    const store = useVerificationStore();
    const lang = store.language as Language;

    const title = lang === "en" ? "Video KYC Consent" : "वीडियो केवाईसी सहमति";
    const description = lang === "en"
        ? "RBI-compliant Video Customer Identification Process"
        : "RBI-अनुपालन वीडियो ग्राहक पहचान प्रक्रिया";

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-blue-50/30 to-purple-50/20 px-4 py-8 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-3xl animate-pulse-glow delay-1000" />
            </div>

            <div className="max-w-3xl w-full glass-card rounded-3xl p-8 md:p-12 shadow-2xl animate-slide-up relative z-10 border-t border-white/50">
                <ProgressBar currentStep={store.currentStep} language={lang} />

                <div className="mb-10 text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary mb-6 animate-pulse-glow shadow-lg shadow-primary/30">
                        <Shield className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-purple-600 to-secondary bg-clip-text text-transparent animate-gradient tracking-tight">
                        {title}
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed">
                        {description}
                    </p>
                </div>

                <div className="space-y-8 mb-10">
                    {/* Info Box */}
                    <div className="p-6 bg-blue-50/50 border border-blue-200/60 rounded-2xl backdrop-blur-md shadow-sm">
                        <h3 className="font-bold text-blue-900 mb-3 text-lg flex items-center gap-2">
                            <FileText className="w-5 h-5" />
                            {lang === "en" ? "What is Video KYC?" : "वीडियो केवाईसी क्या है?"}
                        </h3>
                        <p className="text-blue-800/80 leading-relaxed">
                            {lang === "en"
                                ? "Video KYC is an RBI-regulated process where you'll verify your identity through a live video session. Our AI will guide you through document capture and verification, followed by a live interaction with an authorized official."
                                : "वीडियो केवाईसी एक आरबीआई-विनियमित प्रक्रिया है जहां आप एक लाइव वीडियो सत्र के माध्यम से अपनी पहचान सत्यापित करेंगे। हमारा एआई आपको दस्तावेज़ कैप्चर और सत्यापन के माध्यम से निर्देशित करेगा, इसके बाद एक अधिकृत अधिकारी के साथ लाइव इंटरैक्शन होगा।"}
                        </p>
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-5 bg-white/40 border border-white/60 rounded-xl hover:bg-white/60 transition-all hover:shadow-lg hover:-translate-y-1 group">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-green-500/10 rounded-xl group-hover:bg-green-500/20 transition-colors">
                                    <Lock className="w-6 h-6 text-green-600" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-foreground mb-1">
                                        {lang === "en" ? "Secure & Private" : "सुरक्षित और निजी"}
                                    </h4>
                                    <p className="text-sm text-muted-foreground">
                                        {lang === "en" ? "End-to-end encrypted" : "एंड-टू-एंड एन्क्रिप्ट"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="p-5 bg-white/40 border border-white/60 rounded-xl hover:bg-white/60 transition-all hover:shadow-lg hover:-translate-y-1 group">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-purple-500/10 rounded-xl group-hover:bg-purple-500/20 transition-colors">
                                    <Sparkles className="w-6 h-6 text-purple-600" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-foreground mb-1">
                                        {lang === "en" ? "AI-Guided" : "एआई-निर्देशित"}
                                    </h4>
                                    <p className="text-sm text-muted-foreground">
                                        {lang === "en" ? "Step-by-step guidance" : "चरण-दर-चरण मार्गदर्शन"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="p-5 bg-white/40 border border-white/60 rounded-xl hover:bg-white/60 transition-all hover:shadow-lg hover:-translate-y-1 group">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-orange-500/10 rounded-xl group-hover:bg-orange-500/20 transition-colors">
                                    <Zap className="w-6 h-6 text-orange-600" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-foreground mb-1">
                                        {lang === "en" ? "Fast & Easy" : "तेज़ और आसान"}
                                    </h4>
                                    <p className="text-sm text-muted-foreground">
                                        {lang === "en" ? "Complete in ~10 minutes" : "~10 मिनट में पूरा करें"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="p-5 bg-white/40 border border-white/60 rounded-xl hover:bg-white/60 transition-all hover:shadow-lg hover:-translate-y-1 group">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-blue-500/10 rounded-xl group-hover:bg-blue-500/20 transition-colors">
                                    <CheckCircle2 className="w-6 h-6 text-blue-600" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-foreground mb-1">
                                        {lang === "en" ? "RBI Compliant" : "आरबीआई अनुपालित"}
                                    </h4>
                                    <p className="text-sm text-muted-foreground">
                                        {lang === "en" ? "Meets all regulations" : "सभी नियमों को पूरा करता है"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Requirements Box */}
                    <div className="p-5 bg-yellow-500/5 border border-yellow-500/20 rounded-2xl backdrop-blur-sm">
                        <div className="flex gap-4">
                            <div className="p-2 bg-yellow-100 rounded-full h-fit">
                                <AlertCircle className="w-5 h-5 text-yellow-700" />
                            </div>
                            <div>
                                <p className="text-yellow-900 font-bold mb-3">
                                    {lang === "en" ? "What you'll need:" : "आपको क्या चाहिए:"}
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                                    <li className="text-sm text-yellow-800 list-none flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                                        {lang === "en" ? "A valid PAN Card" : "एक वैध पैन कार्ड"}
                                    </li>
                                    <li className="text-sm text-yellow-800 list-none flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                                        {lang === "en" ? "A valid Aadhaar Card" : "एक वैध आधार कार्ड"}
                                    </li>
                                    <li className="text-sm text-yellow-800 list-none flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                                        {lang === "en" ? "A working camera" : "एक कार्यशील कैमरा"}
                                    </li>
                                    <li className="text-sm text-yellow-800 list-none flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                                        {lang === "en" ? "Good internet connection" : "अच्छा इंटरनेट कनेक्शन"}
                                    </li>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-border/50">
                    <button
                        onClick={() => store.setLanguage(lang === "en" ? "hi" : "en")}
                        className="px-6 py-4 border-2 border-border text-foreground rounded-xl font-semibold hover:bg-muted/50 transition-all flex items-center justify-center gap-2"
                    >
                        <span className="text-lg">🌐</span>
                        {lang === "en" ? "हिंदी में जारी रखें" : "Continue in English"}
                    </button>

                    <button
                        onClick={() => {
                            store.setConsent(true);
                            store.setCurrentStep("document-upload");
                        }}
                        className="flex-1 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
                    >
                        {lang === "en" ? "I Agree & Continue" : "मैं सहमत हूँ और जारी रखूँ"}
                        <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </div>
    );
}
