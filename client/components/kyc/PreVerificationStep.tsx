import { ArrowLeft, CheckCircle2, ChevronRight, FileText, User, ShieldCheck, Edit2 } from "lucide-react";
import { useVerificationStore } from "@/store/verificationStore";
import { ProgressBar } from "@/components/ProgressBar";

type Language = "en" | "hi";

export function PreVerificationStep() {
    const store = useVerificationStore();
    const lang = store.language as Language;

    const title = lang === "en" ? "Review & Confirm" : "समीक्षा और पुष्टि करें";
    const description = lang === "en" ? "Review your information before live verification" : "लाइव सत्यापन से पहले अपनी जानकारी की समीक्षा करें";

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-blue-50/30 to-purple-50/20 py-8 px-4 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[30%] left-[10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
                <div className="absolute bottom-[20%] right-[20%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-3xl animate-pulse-glow delay-1000" />
            </div>

            <div className="max-w-3xl mx-auto relative z-10">
                <ProgressBar currentStep={store.currentStep} language={lang} />

                <div className="mb-8 flex flex-col items-center text-center">
                    <h1 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        {title}
                    </h1>
                    <p className="text-muted-foreground max-w-lg">{description}</p>
                </div>

                <div className="glass-card rounded-3xl p-8 md:p-10 space-y-8 shadow-2xl animate-slide-up border-t border-white/50">

                    {/* Personal Info Summary */}
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
                        <div className="relative p-6 bg-background/60 backdrop-blur-md rounded-2xl border border-border/50">
                            <div className="flex justify-between items-start mb-6">
                                <h3 className="font-bold text-lg flex items-center gap-2 text-foreground">
                                    <div className="p-2 bg-primary/10 rounded-lg">
                                        <User className="w-5 h-5 text-primary" />
                                    </div>
                                    {lang === "en" ? "Personal Information" : "व्यक्तिगत जानकारी"}
                                </h3>
                                <button
                                    onClick={() => store.setCurrentStep("personal-info")}
                                    className="text-xs flex items-center gap-1 bg-primary/5 px-3 py-1.5 rounded-full border border-primary/20 text-primary hover:bg-primary/10 transition-all"
                                >
                                    <Edit2 className="w-3 h-3" />
                                    {lang === "en" ? "Edit" : "संपादित करें"}
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                                <div className="space-y-1">
                                    <p className="text-muted-foreground text-xs uppercase tracking-wider">{lang === "en" ? "Full Name" : "पूरा नाम"}</p>
                                    <p className="font-semibold text-base">{store.firstName} {store.lastName}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-muted-foreground text-xs uppercase tracking-wider">{lang === "en" ? "Email Address" : "ईमेल पता"}</p>
                                    <p className="font-semibold text-base">{store.email}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-muted-foreground text-xs uppercase tracking-wider">{lang === "en" ? "Date of Birth" : "जन्म तिथि"}</p>
                                    <p className="font-semibold text-base">{store.dob}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-muted-foreground text-xs uppercase tracking-wider">{lang === "en" ? "Address" : "पता"}</p>
                                    <p className="font-semibold text-base leading-relaxed">{store.address}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Documents Summary */}
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-secondary/20 to-primary/20 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
                        <div className="relative p-6 bg-background/60 backdrop-blur-md rounded-2xl border border-border/50">
                            <div className="flex justify-between items-start mb-6">
                                <h3 className="font-bold text-lg flex items-center gap-2 text-foreground">
                                    <div className="p-2 bg-secondary/10 rounded-lg">
                                        <FileText className="w-5 h-5 text-secondary" />
                                    </div>
                                    {lang === "en" ? "Uploaded Documents" : "अपलोड किए गए दस्तावेज़"}
                                </h3>
                                <button
                                    onClick={() => store.setCurrentStep("document-upload")}
                                    className="text-xs flex items-center gap-1 bg-secondary/5 px-3 py-1.5 rounded-full border border-secondary/20 text-secondary hover:bg-secondary/10 transition-all"
                                >
                                    <Edit2 className="w-3 h-3" />
                                    {lang === "en" ? "Change" : "बदलें"}
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex items-center justify-between p-3 bg-white/40 rounded-xl border border-white/60">
                                    <span className="text-sm font-medium text-muted-foreground">{lang === "en" ? "PAN Card" : "पैन कार्ड"}</span>
                                    <div className="flex items-center gap-2 text-green-600 bg-green-50 px-2 py-1 rounded-lg border border-green-100">
                                        <CheckCircle2 className="w-4 h-4" />
                                        <span className="text-xs font-bold">Uploaded</span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-white/40 rounded-xl border border-white/60">
                                    <span className="text-sm font-medium text-muted-foreground">{lang === "en" ? "Aadhaar Front" : "आधार फ्रंट"}</span>
                                    <div className="flex items-center gap-2 text-green-600 bg-green-50 px-2 py-1 rounded-lg border border-green-100">
                                        <CheckCircle2 className="w-4 h-4" />
                                        <span className="text-xs font-bold">Uploaded</span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-white/40 rounded-xl border border-white/60">
                                    <span className="text-sm font-medium text-muted-foreground">{lang === "en" ? "Aadhaar Back" : "आधार बैक"}</span>
                                    <div className="flex items-center gap-2 text-green-600 bg-green-50 px-2 py-1 rounded-lg border border-green-100">
                                        <CheckCircle2 className="w-4 h-4" />
                                        <span className="text-xs font-bold">Uploaded</span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-white/40 rounded-xl border border-white/60">
                                    <span className="text-sm font-medium text-muted-foreground">{lang === "en" ? "Selfie" : "सेल्फी"}</span>
                                    <div className="flex items-center gap-2 text-green-600 bg-green-50 px-2 py-1 rounded-lg border border-green-100">
                                        <CheckCircle2 className="w-4 h-4" />
                                        <span className="text-xs font-bold">Uploaded</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 pt-6 border-t border-border/50">
                        <button
                            onClick={() => store.setCurrentStep("personal-info")}
                            className="px-6 py-4 border-2 border-border text-foreground rounded-xl font-semibold hover:bg-muted/50 transition-all flex items-center gap-2"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            {lang === "en" ? "Back" : "वापस"}
                        </button>
                        <button
                            onClick={() => store.setCurrentStep("live-verification")}
                            className="flex-1 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
                        >
                            <ShieldCheck className="w-6 h-6" />
                            {lang === "en" ? "Start Live Verification" : "लाइव सत्यापन शुरू करें"}
                            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
