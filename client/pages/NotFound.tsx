import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowRight, Home } from "lucide-react";
import { useVerificationStore } from "@/store/verificationStore";

const NotFound = () => {
  const location = useLocation();
  const store = useVerificationStore();
  const lang = store.language || "en";

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-blue-50/30 to-purple-50/20 px-4">
      <div className="text-center max-w-md w-full glass-card p-12 rounded-3xl shadow-2xl animate-slide-up relative overflow-hidden">

        {/* Background Decoration */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow delay-1000" />

        <div className="mb-8 flex justify-center relative z-10">
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-destructive/10 to-destructive/5 rounded-full flex items-center justify-center border border-destructive/20 shadow-lg">
              <AlertCircle className="w-10 h-10 text-destructive animate-pulse" />
            </div>
            <div className="absolute inset-0 rounded-full bg-destructive/5 animate-ping" />
          </div>
        </div>

        <h1 className="text-8xl font-bold mb-2 bg-gradient-to-r from-destructive via-orange-500 to-destructive bg-clip-text text-transparent animate-gradient relative z-10">
          404
        </h1>
        <p className="text-2xl font-bold mb-4 text-foreground relative z-10">Page Not Found</p>
        <p className="text-muted-foreground mb-10 leading-relaxed relative z-10">
          The page you're looking for doesn't exist or has been moved. Don't worry, let's get you back on track!
        </p>

        <div className="flex flex-col gap-4 relative z-10">
          <Link
            to="/kyc"
            className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold shadow-lg hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
          >
            {lang === "en" ? "Start KYC Verification" : "केवाईसी सत्यापन शुरू करें"}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/"
            className="w-full py-4 bg-background/50 border border-border text-foreground rounded-xl font-semibold hover:bg-muted/50 transition-all flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            {lang === "en" ? "Go to Home" : "घर जाओ"}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
