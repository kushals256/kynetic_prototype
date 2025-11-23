import { useState } from "react";
import { ArrowLeft, ChevronRight, User, Mail, Calendar, MapPin, AlertCircle } from "lucide-react";
import { useVerificationStore } from "@/store/verificationStore";
import { ProgressBar } from "@/components/ProgressBar";

type Language = "en" | "hi";

export function PersonalInfoStep() {
    const store = useVerificationStore();
    const lang = store.language as Language;
    const [error, setError] = useState("");

    const title = lang === "en" ? "Personal Information" : "व्यक्तिगत जानकारी";
    const description = lang === "en" ? "Provide your details for verification" : "सत्यापन के लिए अपना विवरण प्रदान करें";

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-blue-50/30 to-purple-50/20 py-8 px-4 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] left-[20%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
                <div className="absolute bottom-[20%] right-[10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-3xl animate-pulse-glow delay-1000" />
            </div>

            <div className="max-w-3xl mx-auto relative z-10">
                <ProgressBar currentStep={store.currentStep} language={lang} />

                <div className="mb-8 flex flex-col items-center text-center">
                    <h1 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        {title}
                    </h1>
                    <p className="text-muted-foreground max-w-lg">{description}</p>
                </div>

                <div className="glass-card rounded-3xl p-8 md:p-10 shadow-2xl animate-slide-up border-t border-white/50">
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold flex items-center gap-2 text-foreground/80">
                                    <User className="w-4 h-4 text-primary" />
                                    {lang === "en" ? "First Name" : "पहला नाम"}
                                </label>
                                <input
                                    type="text"
                                    value={store.firstName}
                                    onChange={(e) => {
                                        store.setPersonalInfo(e.target.value, store.lastName, store.email, store.dob, store.address);
                                        setError("");
                                    }}
                                    placeholder={lang === "en" ? "Enter first name" : "पहला नाम दर्ज करें"}
                                    className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 bg-background/50 backdrop-blur-sm transition-all hover:border-primary/50"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold flex items-center gap-2 text-foreground/80">
                                    <User className="w-4 h-4 text-primary" />
                                    {lang === "en" ? "Last Name" : "अंतिम नाम"}
                                </label>
                                <input
                                    type="text"
                                    value={store.lastName}
                                    onChange={(e) => {
                                        store.setPersonalInfo(store.firstName, e.target.value, store.email, store.dob, store.address);
                                        setError("");
                                    }}
                                    placeholder={lang === "en" ? "Enter last name" : "अंतिम नाम दर्ज करें"}
                                    className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 bg-background/50 backdrop-blur-sm transition-all hover:border-primary/50"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold flex items-center gap-2 text-foreground/80">
                                <Mail className="w-4 h-4 text-primary" />
                                {lang === "en" ? "Email Address" : "ईमेल पता"}
                            </label>
                            <input
                                type="email"
                                value={store.email}
                                onChange={(e) => {
                                    store.setPersonalInfo(store.firstName, store.lastName, e.target.value, store.dob, store.address);
                                    setError("");
                                }}
                                placeholder={lang === "en" ? "your@email.com" : "आपका@email.com"}
                                className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 bg-background/50 backdrop-blur-sm transition-all hover:border-primary/50"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold flex items-center gap-2 text-foreground/80">
                                <Calendar className="w-4 h-4 text-primary" />
                                {lang === "en" ? "Date of Birth" : "जन्म तिथि"}
                            </label>
                            <input
                                type="date"
                                value={store.dob}
                                onChange={(e) => {
                                    store.setPersonalInfo(store.firstName, store.lastName, store.email, e.target.value, store.address);
                                    setError("");
                                }}
                                className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 bg-background/50 backdrop-blur-sm transition-all hover:border-primary/50"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold flex items-center gap-2 text-foreground/80">
                                <MapPin className="w-4 h-4 text-primary" />
                                {lang === "en" ? "Address" : "पता"}
                            </label>
                            <textarea
                                value={store.address}
                                onChange={(e) => {
                                    store.setPersonalInfo(store.firstName, store.lastName, store.email, store.dob, e.target.value);
                                    setError("");
                                }}
                                placeholder={lang === "en" ? "Enter your full address" : "अपना पूरा पता दर्ज करें"}
                                className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 h-32 resize-none bg-background/50 backdrop-blur-sm transition-all hover:border-primary/50"
                            />
                        </div>

                        {error && (
                            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 animate-shake">
                                <AlertCircle className="w-5 h-5 text-red-600" />
                                <p className="text-sm font-semibold text-red-700">{error}</p>
                            </div>
                        )}

                        <div className="flex gap-4 pt-6 border-t border-border/50">
                            <button
                                onClick={() => store.setCurrentStep("document-upload")}
                                className="px-6 py-4 border-2 border-border text-foreground rounded-xl font-semibold hover:bg-muted/50 transition-all flex items-center gap-2"
                            >
                                <ArrowLeft className="w-5 h-5" />
                                {lang === "en" ? "Back" : "वापस"}
                            </button>
                            <button
                                onClick={() => {
                                    if (!store.firstName || !store.lastName || !store.email || !store.dob || !store.address) {
                                        setError(lang === "en" ? "Please fill all fields" : "कृपया सभी फील्ड भरें");
                                        return;
                                    }
                                    store.setCurrentStep("pre-verification-check");
                                }}
                                className="flex-1 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
                            >
                                {lang === "en" ? "Review Details" : "विवरण की समीक्षा करें"}
                                <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
