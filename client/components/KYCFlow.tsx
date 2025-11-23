import { useEffect, useRef, useState } from "react";
import { useVerificationStore } from "@/store/verificationStore";
import {
  Loader2,
  CheckCircle2,
  AlertCircle,
  Upload,
  User,
  FileText,
  Camera,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";

type Language = "en" | "hi";

interface StepConfig {
  title_en: string;
  title_hi: string;
  description_en: string;
  description_hi: string;
}

const STEP_CONFIG: Record<string, StepConfig> = {
  consent: {
    title_en: "Video KYC Consent",
    title_hi: "वीडियो केवाईसी सहमति",
    description_en: "RBI-compliant Video Customer Identification Process",
    description_hi: "RBI-अनुपालन वीडियो ग्राहक पहचान प्रक्रिया",
  },
  "document-upload": {
    title_en: "Upload Documents",
    title_hi: "दस्तावेज़ अपलोड करें",
    description_en: "Upload PAN Card and Aadhaar Card (Front & Back)",
    description_hi: "पैन कार्ड और आधार कार्ड (आगे और पीछे) अपलोड करें",
  },
  "personal-info": {
    title_en: "Personal Information",
    title_hi: "व्यक्तिगत जानकारी",
    description_en: "Provide your details for verification",
    description_hi: "सत्यापन के लिए अपना विवरण प्रदान करें",
  },
  "pre-verification-check": {
    title_en: "Review & Confirm",
    title_hi: "समीक्षा और पुष्टि करें",
    description_en: "Review your information before live verification",
    description_hi: "लाइव सत्यापन से पहले अपनी जानकारी की समीक्षा करें",
  },
};

export function KYCFlow() {
  const store = useVerificationStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const lang = store.language as Language;
  const currentStepConfig = STEP_CONFIG[store.currentStep];
  const title = currentStepConfig?.[`title_${lang}`] || store.currentStep;
  const description = currentStepConfig?.[`description_${lang}`] || "";

  // STEP 1: CONSENT
  const renderConsent = () => (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-blue-50/30 px-4">
      <div className="max-w-2xl w-full bg-card border border-border rounded-2xl p-8 shadow-lg">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            {title}
          </h1>
          <p className="text-lg text-muted-foreground">{description}</p>
        </div>

        <div className="space-y-6 mb-8">
          <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-3">
              {lang === "en" ? "What is Video KYC?" : "वीडियो केवाईसी क्या है?"}
            </h3>
            <p className="text-sm text-blue-900 mb-3">
              {lang === "en"
                ? "Video KYC is an RBI-regulated process where you'll verify your identity through a live video session. Our AI will guide you through document capture and verification, followed by a live interaction with an authorized official."
                : "वीडियो केवाईसी एक आरबीआई-विनियमित प्रक्रिया है जहां आप एक लाइव वीडियो सत्र के माध्यम से अपनी पहचान सत्यापित करेंगे। हमारा एआई आपको दस्तावेज़ कैप्चर और सत्यापन के माध्यम से निर्देशित करेगा, इसके बाद एक अधिकृत अधिकारी के साथ लाइव इंटरैक्शन होगा।"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">
                    {lang === "en" ? "Secure & Private" : "सुरक्षित और निजी"}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {lang === "en"
                      ? "End-to-end encrypted"
                      : "एंड-टू-एंड एन्क्रिप्ट"}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">
                    {lang === "en" ? "AI-Guided" : "एआई-निर्देशित"}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {lang === "en"
                      ? "Step-by-step guidance"
                      : "चरण-दर-चरण मार्गदर्शन"}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">
                    {lang === "en" ? "Fast & Easy" : "तेज़ और आसान"}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {lang === "en"
                      ? "Complete in ~10 minutes"
                      : "~10 मिनट में पूरा करें"}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">
                    {lang === "en" ? "RBI Compliant" : "आरबीआई अनुपालित"}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {lang === "en"
                      ? "Meets all regulations"
                      : "सभी नियमों को पूरा करता है"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-yellow-900 font-semibold mb-2">
                  {lang === "en" ? "What you'll need:" : "आपको क्या चाहिए:"}
                </p>
                <ul className="text-sm text-yellow-900 space-y-1">
                  <li>
                    • {lang === "en" ? "A valid PAN Card" : "एक वैध पैन कार्ड"}
                  </li>
                  <li>
                    • {lang === "en" ? "A valid Aadhaar Card" : "एक वैध आधार कार्ड"}
                  </li>
                  <li>
                    • {lang === "en" ? "A working camera" : "एक कार्यशील कैमरा"}
                  </li>
                  <li>
                    • {lang === "en" ? "Internet connection" : "इंटरनेट कनेक्शन"}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => store.setLanguage(lang === "en" ? "hi" : "en")}
            className="px-4 py-2 border border-border text-foreground rounded-lg hover:bg-muted transition-all"
          >
            {lang === "en" ? "हिंदी" : "English"}
          </button>

          <button
            onClick={() => {
              store.setConsent(true);
              store.setCurrentStep("document-upload");
            }}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all flex items-center justify-center gap-2"
          >
            {lang === "en" ? "I Agree & Continue" : "मैं सहमत हूँ और जारी रखूँ"}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );

  // STEP 2: DOCUMENT UPLOAD
  const renderDocumentUpload = () => (
    <div className="min-h-screen bg-gradient-to-br from-background to-blue-50/30 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => store.setCurrentStep("consent")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            {lang === "en" ? "Back" : "वापस"}
          </button>

          <h1 className="text-3xl font-bold mb-2">{title}</h1>
          <p className="text-muted-foreground">{description}</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-8 space-y-6">
          {/* PAN Card Upload */}
          <div>
            <label className="block text-sm font-semibold mb-4">
              {lang === "en" ? "PAN Card" : "पैन कार्ड"}
            </label>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary hover:bg-primary/5 transition-all cursor-pointer">
              <input
                type="file"
                id="pan-upload"
                accept="image/*,.pdf"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    store.setUploadedDocuments(
                      e.target.files[0],
                      store.uploadedAadhaarFront,
                      store.uploadedAadhaarBack,
                      store.uploadedSelfie
                    );
                  }
                }}
                className="hidden"
              />
              <label htmlFor="pan-upload" className="cursor-pointer block">
                {store.uploadedPAN ? (
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-8 h-8 text-accent" />
                    <span className="font-semibold">{store.uploadedPAN.name}</span>
                  </div>
                ) : (
                  <div>
                    <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="font-semibold mb-1">
                      {lang === "en"
                        ? "Click to upload PAN Card"
                        : "पैन कार्ड अपलोड करने के लिए क्लिक करें"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      PNG, JPG or PDF (max. 10MB)
                    </p>
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Aadhaar Front Upload */}
          <div>
            <label className="block text-sm font-semibold mb-4">
              {lang === "en" ? "Aadhaar Card (Front)" : "आधार कार्ड (आगे)"}
            </label>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary hover:bg-primary/5 transition-all cursor-pointer">
              <input
                type="file"
                id="aadhaar-front-upload"
                accept="image/*,.pdf"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    store.setUploadedDocuments(
                      store.uploadedPAN,
                      e.target.files[0],
                      store.uploadedAadhaarBack,
                      store.uploadedSelfie
                    );
                  }
                }}
                className="hidden"
              />
              <label htmlFor="aadhaar-front-upload" className="cursor-pointer block">
                {store.uploadedAadhaarFront ? (
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-8 h-8 text-accent" />
                    <span className="font-semibold">{store.uploadedAadhaarFront.name}</span>
                  </div>
                ) : (
                  <div>
                    <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="font-semibold mb-1">
                      {lang === "en"
                        ? "Click to upload Aadhaar Front"
                        : "आधार फ्रंट अपलोड करने के लिए क्लिक करें"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      PNG, JPG or PDF (max. 10MB)
                    </p>
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Aadhaar Back Upload */}
          <div>
            <label className="block text-sm font-semibold mb-4">
              {lang === "en" ? "Aadhaar Card (Back)" : "आधार कार्ड (पीछे)"}
            </label>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary hover:bg-primary/5 transition-all cursor-pointer">
              <input
                type="file"
                id="aadhaar-back-upload"
                accept="image/*,.pdf"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    store.setUploadedDocuments(
                      store.uploadedPAN,
                      store.uploadedAadhaarFront,
                      e.target.files[0],
                      store.uploadedSelfie
                    );
                  }
                }}
                className="hidden"
              />
              <label htmlFor="aadhaar-back-upload" className="cursor-pointer block">
                {store.uploadedAadhaarBack ? (
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-8 h-8 text-accent" />
                    <span className="font-semibold">{store.uploadedAadhaarBack.name}</span>
                  </div>
                ) : (
                  <div>
                    <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="font-semibold mb-1">
                      {lang === "en"
                        ? "Click to upload Aadhaar Back"
                        : "आधार बैक अपलोड करने के लिए क्लिक करें"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      PNG, JPG or PDF (max. 10MB)
                    </p>
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Selfie Upload */}
          <div>
            <label className="block text-sm font-semibold mb-4">
              {lang === "en" ? "Your Selfie" : "आपका सेल्फी"}
            </label>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary hover:bg-primary/5 transition-all cursor-pointer">
              <input
                type="file"
                id="selfie-upload"
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    store.setUploadedDocuments(
                      store.uploadedPAN,
                      store.uploadedAadhaarFront,
                      store.uploadedAadhaarBack,
                      e.target.files[0]
                    );
                  }
                }}
                className="hidden"
              />
              <label htmlFor="selfie-upload" className="cursor-pointer block">
                {store.uploadedSelfie ? (
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-8 h-8 text-accent" />
                    <span className="font-semibold">{store.uploadedSelfie.name}</span>
                  </div>
                ) : (
                  <div>
                    <Camera className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="font-semibold mb-1">
                      {lang === "en"
                        ? "Click to upload Selfie"
                        : "सेल्फी अपलोड करने के लिए क्लिक करें"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Clear, well-lit photo facing camera
                    </p>
                  </div>
                )}
              </label>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-900">{error}</p>
            </div>
          )}

          <div className="flex gap-4 pt-6">
            <button
              onClick={() => store.setCurrentStep("consent")}
              className="flex-1 px-6 py-3 border border-border text-foreground rounded-lg font-semibold hover:bg-muted transition-all"
            >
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
              className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all flex items-center justify-center gap-2"
            >
              {lang === "en" ? "Next" : "अगला"}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // STEP 3: PERSONAL INFO
  const renderPersonalInfo = () => (
    <div className="min-h-screen bg-gradient-to-br from-background to-blue-50/30 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => store.setCurrentStep("document-upload")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            {lang === "en" ? "Back" : "वापस"}
          </button>

          <h1 className="text-3xl font-bold mb-2">{title}</h1>
          <p className="text-muted-foreground">{description}</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-8">
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  {lang === "en" ? "First Name" : "पहला नाम"}
                </label>
                <input
                  type="text"
                  value={store.firstName}
                  onChange={(e) => store.setPersonalInfo(e.target.value, store.lastName, store.email, store.dob, store.address)}
                  placeholder={lang === "en" ? "First Name" : "पहला नाम"}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">
                  {lang === "en" ? "Last Name" : "अंतिम नाम"}
                </label>
                <input
                  type="text"
                  value={store.lastName}
                  onChange={(e) => store.setPersonalInfo(store.firstName, e.target.value, store.email, store.dob, store.address)}
                  placeholder={lang === "en" ? "Last Name" : "अंतिम नाम"}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                {lang === "en" ? "Email Address" : "ईमेल पता"}
              </label>
              <input
                type="email"
                value={store.email}
                onChange={(e) => store.setPersonalInfo(store.firstName, store.lastName, e.target.value, store.dob, store.address)}
                placeholder={lang === "en" ? "your@email.com" : "आपका@email.com"}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                {lang === "en" ? "Date of Birth" : "जन्म तिथि"}
              </label>
              <input
                type="date"
                value={store.dob}
                onChange={(e) => store.setPersonalInfo(store.firstName, store.lastName, store.email, e.target.value, store.address)}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                {lang === "en" ? "Address" : "पता"}
              </label>
              <textarea
                value={store.address}
                onChange={(e) => store.setPersonalInfo(store.firstName, store.lastName, store.email, store.dob, e.target.value)}
                placeholder={lang === "en" ? "Your full address" : "आपका पूरा पता"}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary h-24 resize-none"
              />
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-900">{error}</p>
              </div>
            )}

            <div className="flex gap-4 pt-6">
              <button
                onClick={() => store.setCurrentStep("document-upload")}
                className="flex-1 px-6 py-3 border border-border text-foreground rounded-lg font-semibold hover:bg-muted transition-all"
              >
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
                className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all flex items-center justify-center gap-2"
              >
                {lang === "en" ? "Review" : "समीक्षा"}
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // STEP 4: PRE-VERIFICATION CHECK
  const renderPreVerificationCheck = () => (
    <div className="min-h-screen bg-gradient-to-br from-background to-blue-50/30 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => store.setCurrentStep("personal-info")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            {lang === "en" ? "Back" : "वापस"}
          </button>

          <h1 className="text-3xl font-bold mb-2">{title}</h1>
          <p className="text-muted-foreground">{description}</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-8 space-y-6">
          {/* Personal Info Summary */}
          <div className="p-6 bg-muted rounded-lg relative group">
            {/* ADD EDIT BUTTON */}
            <button
              onClick={() => store.setCurrentStep("personal-info")}
              className="absolute top-4 right-4 text-xs bg-white px-3 py-1 rounded border border-primary text-primary hover:bg-primary/5 transition-all"
            >
              {lang === "en" ? "Edit" : "संपादित करें"}
            </button>

            <h3 className="font-semibold mb-4">
              {lang === "en" ? "Personal Information" : "व्यक्तिगत जानकारी"}
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">
                  {lang === "en" ? "Name" : "नाम"}
                </p>
                <p className="font-semibold">{store.firstName} {store.lastName}</p>
              </div>
              <div>
                <p className="text-muted-foreground">
                  {lang === "en" ? "Email" : "ईमेल"}
                </p>
                <p className="font-semibold">{store.email}</p>
              </div>
              <div>
                <p className="text-muted-foreground">
                  {lang === "en" ? "Date of Birth" : "जन्म तिथि"}
                </p>
                <p className="font-semibold">{store.dob}</p>
              </div>
              <div>
                <p className="text-muted-foreground">
                  {lang === "en" ? "Address" : "पता"}
                </p>
                <p className="font-semibold text-xs">{store.address}</p>
              </div>
            </div>
          </div>

          {/* Documents Summary */}
          <div className="p-6 bg-muted rounded-lg relative group">
            {/* ADD EDIT BUTTON */}
            <button
              onClick={() => store.setCurrentStep("document-upload")}
              className="absolute top-4 right-4 text-xs bg-white px-3 py-1 rounded border border-primary text-primary hover:bg-primary/5 transition-all"
            >
              {lang === "en" ? "Change Files" : "फाइलें बदलें"}
            </button>

            <h3 className="font-semibold mb-4">
              {lang === "en" ? "Uploaded Documents" : "अपलोड किए गए दस्तावेज़"}
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {lang === "en" ? "PAN Card" : "पैन कार्ड"}
                </span>
                <CheckCircle2 className="w-5 h-5 text-accent" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {lang === "en" ? "Aadhaar (Front)" : "आधार (आगे)"}
                </span>
                <CheckCircle2 className="w-5 h-5 text-accent" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {lang === "en" ? "Aadhaar (Back)" : "आधार (पीछे)"}
                </span>
                <CheckCircle2 className="w-5 h-5 text-accent" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {lang === "en" ? "Selfie" : "सेल्फी"}
                </span>
                <CheckCircle2 className="w-5 h-5 text-accent" />
              </div>
            </div>
          </div>

          {/* Ready for Live Verification */}
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-green-900 font-semibold">
                  {lang === "en"
                    ? "Ready for Live Verification"
                    : "लाइव सत्यापन के लिए तैयार"}
                </p>
                <p className="text-sm text-green-800 mt-1">
                  {lang === "en"
                    ? "All documents are uploaded and verified. You're ready to proceed with live video KYC."
                    : "सभी दस्तावेज़ अपलोड और सत्यापित हैं। आप लाइव वीडियो केवाईसी के साथ आगे बढ़ने के लिए तैयार हैं।"}
                </p>
              </div>
            </div>
          </div>

          {/* Checklist */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900 font-semibold mb-3">
              {lang === "en" ? "Before you proceed:" : "आगे बढ़ने से पहले:"}
            </p>
            <ul className="space-y-2 text-sm text-blue-900">
              <li>✓ {lang === "en" ? "Ensure good lighting" : "सुनिश्चित करें कि अच्छी रोशनी है"}</li>
              <li>✓ {lang === "en" ? "Clear camera view" : "कैमरा का स्पष्ट दृश्य"}</li>
              <li>✓ {lang === "en" ? "Stable internet connection" : "स्थिर इंटरनेट कनेक्शन"}</li>
              <li>✓ {lang === "en" ? "Quiet environment" : "शांत वातावरण"}</li>
            </ul>
          </div>

          <div className="flex gap-4 pt-6">
            <button
              onClick={() => store.setCurrentStep("personal-info")}
              className="flex-1 px-6 py-3 border border-border text-foreground rounded-lg font-semibold hover:bg-muted transition-all"
            >
              {lang === "en" ? "Back" : "वापस"}
            </button>
            <button
              onClick={() => {
                store.startSession();
              }}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all flex items-center justify-center gap-2"
            >
              {lang === "en" ? "Start Live Verification" : "लाइव सत्यापन शुरू करें"}
              <Camera className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Render based on current step
  switch (store.currentStep) {
    case "consent":
      return renderConsent();
    case "document-upload":
      return renderDocumentUpload();
    case "personal-info":
      return renderPersonalInfo();
    case "pre-verification-check":
      return renderPreVerificationCheck();
    default:
      return <div>Unknown step</div>;
  }
}
