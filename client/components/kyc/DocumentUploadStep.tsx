import { useState } from "react";
import { ArrowLeft, FileText, CheckCircle2, Upload, X, Camera, ChevronRight, AlertCircle } from "lucide-react";
import { useVerificationStore } from "@/store/verificationStore";
import { ProgressBar } from "@/components/ProgressBar";

type Language = "en" | "hi";

export function DocumentUploadStep() {
    const store = useVerificationStore();
    const lang = store.language as Language;
    const [error, setError] = useState("");

    const title = lang === "en" ? "Upload Documents" : "दस्तावेज़ अपलोड करें";
    const description = lang === "en"
        ? "Upload PAN Card and Aadhaar Card (Front & Back)"
        : "पैन कार्ड और आधार कार्ड (आगे और पीछे) अपलोड करें";

    const [previews, setPreviews] = useState<{
        pan: string | null;
        aadhaarFront: string | null;
        aadhaarBack: string | null;
        selfie: string | null;
    }>({
        pan: null,
        aadhaarFront: null,
        aadhaarBack: null,
        selfie: null,
    });

    const handleFileSelect = (
        file: File | null,
        type: "pan" | "aadhaarFront" | "aadhaarBack" | "selfie"
    ) => {
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setPreviews((prev) => ({
                    ...prev,
                    [type]: e.target?.result as string,
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-blue-50/30 to-purple-50/20 py-8 px-4 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
                <div className="absolute bottom-[10%] left-[-10%] w-[30%] h-[30%] bg-secondary/5 rounded-full blur-3xl animate-pulse-glow delay-1000" />
            </div>

            <div className="max-w-3xl mx-auto relative z-10">
                <ProgressBar currentStep={store.currentStep} language={lang} />

                <div className="mb-8 flex flex-col items-center text-center">
                    <h1 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        {title}
                    </h1>
                    <p className="text-muted-foreground max-w-lg">{description}</p>
                </div>

                <div className="glass-card rounded-3xl p-6 md:p-10 space-y-8 animate-slide-up shadow-2xl border-t border-white/50">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* PAN Card Upload */}
                        <div className="space-y-3">
                            <label className="text-sm font-bold flex items-center gap-2 text-foreground/80">
                                <div className="p-1.5 bg-primary/10 rounded-lg">
                                    <FileText className="w-4 h-4 text-primary" />
                                </div>
                                {lang === "en" ? "PAN Card" : "पैन कार्ड"}
                                {store.uploadedPAN && (
                                    <CheckCircle2 className="w-5 h-5 text-green-500 animate-fade-in ml-auto" />
                                )}
                            </label>
                            <div className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all cursor-pointer group relative overflow-hidden h-64 flex flex-col items-center justify-center ${store.uploadedPAN ? 'border-green-500/50 bg-green-50/30' : 'border-border hover:border-primary hover:bg-primary/5'}`}>
                                <input
                                    type="file"
                                    id="pan-upload"
                                    accept="image/*,.pdf"
                                    onChange={(e) => {
                                        if (e.target.files?.[0]) {
                                            const file = e.target.files[0];
                                            store.setUploadedDocuments(
                                                file,
                                                store.uploadedAadhaarFront,
                                                store.uploadedAadhaarBack,
                                                store.uploadedSelfie
                                            );
                                            handleFileSelect(file, "pan");
                                            setError("");
                                        }
                                    }}
                                    className="hidden"
                                />
                                <label htmlFor="pan-upload" className="cursor-pointer w-full h-full flex flex-col items-center justify-center">
                                    {store.uploadedPAN && previews.pan ? (
                                        <div className="relative w-full h-full">
                                            <img
                                                src={previews.pan}
                                                alt="PAN Preview"
                                                className="w-full h-full object-contain rounded-lg"
                                            />
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    e.preventDefault();
                                                    store.setUploadedDocuments(
                                                        null,
                                                        store.uploadedAadhaarFront,
                                                        store.uploadedAadhaarBack,
                                                        store.uploadedSelfie
                                                    );
                                                    setPreviews((prev) => ({ ...prev, pan: null }));
                                                }}
                                                className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all shadow-lg hover:scale-110 z-20"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                            <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm p-2 text-white text-xs truncate rounded-b-lg">
                                                {store.uploadedPAN.name}
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="w-16 h-16 mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all group-hover:scale-110 group-hover:shadow-lg shadow-primary/20">
                                                <Upload className="w-8 h-8 text-primary" />
                                            </div>
                                            <p className="font-semibold mb-1 text-foreground">
                                                {lang === "en" ? "Click to upload" : "अपलोड करने के लिए क्लिक करें"}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                JPG, PNG, PDF (Max 10MB)
                                            </p>
                                        </>
                                    )}
                                </label>
                            </div>
                        </div>

                        {/* Selfie Upload */}
                        <div className="space-y-3">
                            <label className="text-sm font-bold flex items-center gap-2 text-foreground/80">
                                <div className="p-1.5 bg-primary/10 rounded-lg">
                                    <Camera className="w-4 h-4 text-primary" />
                                </div>
                                {lang === "en" ? "Your Selfie" : "आपका सेल्फी"}
                                {store.uploadedSelfie && (
                                    <CheckCircle2 className="w-5 h-5 text-green-500 animate-fade-in ml-auto" />
                                )}
                            </label>
                            <div className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all cursor-pointer group relative overflow-hidden h-64 flex flex-col items-center justify-center ${store.uploadedSelfie ? 'border-green-500/50 bg-green-50/30' : 'border-border hover:border-primary hover:bg-primary/5'}`}>
                                <input
                                    type="file"
                                    id="selfie-upload"
                                    accept="image/*"
                                    onChange={(e) => {
                                        if (e.target.files?.[0]) {
                                            const file = e.target.files[0];
                                            store.setUploadedDocuments(
                                                store.uploadedPAN,
                                                store.uploadedAadhaarFront,
                                                store.uploadedAadhaarBack,
                                                file
                                            );
                                            handleFileSelect(file, "selfie");
                                            setError("");
                                        }
                                    }}
                                    className="hidden"
                                />
                                <label htmlFor="selfie-upload" className="cursor-pointer w-full h-full flex flex-col items-center justify-center">
                                    {store.uploadedSelfie && previews.selfie ? (
                                        <div className="relative w-full h-full">
                                            <img
                                                src={previews.selfie}
                                                alt="Selfie Preview"
                                                className="w-full h-full object-cover rounded-lg"
                                            />
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    e.preventDefault();
                                                    store.setUploadedDocuments(
                                                        store.uploadedPAN,
                                                        store.uploadedAadhaarFront,
                                                        store.uploadedAadhaarBack,
                                                        null
                                                    );
                                                    setPreviews((prev) => ({ ...prev, selfie: null }));
                                                }}
                                                className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all shadow-lg hover:scale-110 z-20"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="w-16 h-16 mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all group-hover:scale-110 group-hover:shadow-lg shadow-primary/20">
                                                <Camera className="w-8 h-8 text-primary" />
                                            </div>
                                            <p className="font-semibold mb-1 text-foreground">
                                                {lang === "en" ? "Upload Selfie" : "सेल्फी अपलोड करें"}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                Clear face photo
                                            </p>
                                        </>
                                    )}
                                </label>
                            </div>
                        </div>

                        {/* Aadhaar Front Upload */}
                        <div className="space-y-3">
                            <label className="text-sm font-bold flex items-center gap-2 text-foreground/80">
                                <div className="p-1.5 bg-primary/10 rounded-lg">
                                    <FileText className="w-4 h-4 text-primary" />
                                </div>
                                {lang === "en" ? "Aadhaar Card (Front)" : "आधार कार्ड (आगे)"}
                                {store.uploadedAadhaarFront && (
                                    <CheckCircle2 className="w-5 h-5 text-green-500 animate-fade-in ml-auto" />
                                )}
                            </label>
                            <div className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all cursor-pointer group relative overflow-hidden h-48 flex flex-col items-center justify-center ${store.uploadedAadhaarFront ? 'border-green-500/50 bg-green-50/30' : 'border-border hover:border-primary hover:bg-primary/5'}`}>
                                <input
                                    type="file"
                                    id="aadhaar-front-upload"
                                    accept="image/*,.pdf"
                                    onChange={(e) => {
                                        if (e.target.files?.[0]) {
                                            const file = e.target.files[0];
                                            store.setUploadedDocuments(
                                                store.uploadedPAN,
                                                file,
                                                store.uploadedAadhaarBack,
                                                store.uploadedSelfie
                                            );
                                            handleFileSelect(file, "aadhaarFront");
                                            setError("");
                                        }
                                    }}
                                    className="hidden"
                                />
                                <label htmlFor="aadhaar-front-upload" className="cursor-pointer w-full h-full flex flex-col items-center justify-center">
                                    {store.uploadedAadhaarFront && previews.aadhaarFront ? (
                                        <div className="relative w-full h-full">
                                            <img
                                                src={previews.aadhaarFront}
                                                alt="Aadhaar Front Preview"
                                                className="w-full h-full object-contain rounded-lg"
                                            />
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    e.preventDefault();
                                                    store.setUploadedDocuments(
                                                        store.uploadedPAN,
                                                        null,
                                                        store.uploadedAadhaarBack,
                                                        store.uploadedSelfie
                                                    );
                                                    setPreviews((prev) => ({ ...prev, aadhaarFront: null }));
                                                }}
                                                className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all shadow-lg hover:scale-110 z-20"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="w-12 h-12 mb-3 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all group-hover:scale-110">
                                                <Upload className="w-6 h-6 text-primary" />
                                            </div>
                                            <p className="font-semibold text-sm text-foreground">
                                                {lang === "en" ? "Front Side" : "सामने की ओर"}
                                            </p>
                                        </>
                                    )}
                                </label>
                            </div>
                        </div>

                        {/* Aadhaar Back Upload */}
                        <div className="space-y-3">
                            <label className="text-sm font-bold flex items-center gap-2 text-foreground/80">
                                <div className="p-1.5 bg-primary/10 rounded-lg">
                                    <FileText className="w-4 h-4 text-primary" />
                                </div>
                                {lang === "en" ? "Aadhaar Card (Back)" : "आधार कार्ड (पीछे)"}
                                {store.uploadedAadhaarBack && (
                                    <CheckCircle2 className="w-5 h-5 text-green-500 animate-fade-in ml-auto" />
                                )}
                            </label>
                            <div className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all cursor-pointer group relative overflow-hidden h-48 flex flex-col items-center justify-center ${store.uploadedAadhaarBack ? 'border-green-500/50 bg-green-50/30' : 'border-border hover:border-primary hover:bg-primary/5'}`}>
                                <input
                                    type="file"
                                    id="aadhaar-back-upload"
                                    accept="image/*,.pdf"
                                    onChange={(e) => {
                                        if (e.target.files?.[0]) {
                                            const file = e.target.files[0];
                                            store.setUploadedDocuments(
                                                store.uploadedPAN,
                                                store.uploadedAadhaarFront,
                                                file,
                                                store.uploadedSelfie
                                            );
                                            handleFileSelect(file, "aadhaarBack");
                                            setError("");
                                        }
                                    }}
                                    className="hidden"
                                />
                                <label htmlFor="aadhaar-back-upload" className="cursor-pointer w-full h-full flex flex-col items-center justify-center">
                                    {store.uploadedAadhaarBack && previews.aadhaarBack ? (
                                        <div className="relative w-full h-full">
                                            <img
                                                src={previews.aadhaarBack}
                                                alt="Aadhaar Back Preview"
                                                className="w-full h-full object-contain rounded-lg"
                                            />
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    e.preventDefault();
                                                    store.setUploadedDocuments(
                                                        store.uploadedPAN,
                                                        store.uploadedAadhaarFront,
                                                        null,
                                                        store.uploadedSelfie
                                                    );
                                                    setPreviews((prev) => ({ ...prev, aadhaarBack: null }));
                                                }}
                                                className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all shadow-lg hover:scale-110 z-20"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="w-12 h-12 mb-3 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all group-hover:scale-110">
                                                <Upload className="w-6 h-6 text-primary" />
                                            </div>
                                            <p className="font-semibold text-sm text-foreground">
                                                {lang === "en" ? "Back Side" : "पीछे की ओर"}
                                            </p>
                                        </>
                                    )}
                                </label>
                            </div>
                        </div>
                    </div>

                    {error && (
                        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 animate-shake">
                            <AlertCircle className="w-5 h-5 text-red-600" />
                            <p className="text-sm font-semibold text-red-700">{error}</p>
                        </div>
                    )}

                    <div className="flex gap-4 pt-4 border-t border-border/50">
                        <button
                            onClick={() => store.setCurrentStep("consent")}
                            className="px-6 py-4 border-2 border-border text-foreground rounded-xl font-semibold hover:bg-muted/50 transition-all flex items-center gap-2"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            {lang === "en" ? "Back" : "वापस"}
                        </button>
                        <button
                            onClick={() => {
                                if (!store.uploadedPAN || !store.uploadedAadhaarFront || !store.uploadedAadhaarBack || !store.uploadedSelfie) {
                                    setError(lang === "en" ? "Please upload all documents" : "कृपया सभी दस्तावेज़ अपलोड करें");
                                    return;
                                }
                                store.setCurrentStep("personal-info");
                            }}
                            className="flex-1 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
                        >
                            {lang === "en" ? "Next Step" : "अगला चरण"}
                            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
