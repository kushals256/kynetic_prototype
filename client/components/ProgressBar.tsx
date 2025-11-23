import { CheckCircle2 } from "lucide-react";

interface ProgressBarProps {
    currentStep: string;
    language: "en" | "hi";
}

export function ProgressBar({ currentStep, language }: ProgressBarProps) {
    const steps = [
        { id: "consent", label_en: "Consent", label_hi: "सहमति" },
        { id: "document-upload", label_en: "Upload", label_hi: "अपलोड" },
        { id: "personal-info", label_en: "Details", label_hi: "विवरण" },
        { id: "pre-verification-check", label_en: "Review", label_hi: "समीक्षा" },
    ];

    const getCurrentStepIndex = () => {
        return steps.findIndex((s) => s.id === currentStep);
    };

    const currentStepIndex = getCurrentStepIndex();

    return (
        <div className="w-full mb-8">
            <div className="relative flex justify-between items-center">
                {/* Background Line */}
                <div className="absolute top-1/2 left-0 w-full h-1 bg-muted -z-10 rounded-full" />

                {/* Active Line */}
                <div
                    className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-primary to-secondary -z-10 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
                />

                {steps.map((step, index) => {
                    const isCompleted = index < currentStepIndex;
                    const isCurrent = index === currentStepIndex;

                    return (
                        <div key={step.id} className="flex flex-col items-center gap-2">
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${isCompleted
                                        ? "bg-primary border-primary text-white scale-110"
                                        : isCurrent
                                            ? "bg-background border-primary text-primary scale-125 shadow-lg shadow-primary/20"
                                            : "bg-background border-muted text-muted-foreground"
                                    }`}
                            >
                                {isCompleted ? (
                                    <CheckCircle2 className="w-5 h-5" />
                                ) : (
                                    <span className="text-xs font-bold">{index + 1}</span>
                                )}
                            </div>
                            <span
                                className={`text-xs font-medium transition-colors duration-300 ${isCurrent ? "text-primary" : "text-muted-foreground"
                                    }`}
                            >
                                {language === "en" ? step.label_en : step.label_hi}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
