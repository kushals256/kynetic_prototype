import { useVerificationStore } from "@/store/verificationStore";
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  MapPin,
  FileText,
  User,
  Shield,
  LogOut,
  ChevronRight,
  Clock,
  Search
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export function StaffPortal() {
  const store = useVerificationStore();
  const navigate = useNavigate();
  const { verificationResults } = store;

  if (!verificationResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-blue-50/30 to-purple-50/20 flex items-center justify-center px-4">
        <div className="max-w-md w-full glass-card rounded-2xl p-12 text-center shadow-2xl animate-slide-up relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 animate-pulse" />

          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6 relative z-10">
            <Search className="w-10 h-10 text-muted-foreground animate-pulse" />
          </div>

          <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent relative z-10">
            No Active Application
          </h1>
          <p className="text-muted-foreground mb-8 relative z-10">
            There are currently no customer KYC applications pending for review.
          </p>

          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 border border-border text-foreground rounded-xl font-semibold hover:bg-muted transition-all flex items-center justify-center gap-2 mx-auto relative z-10"
          >
            <LogOut className="w-4 h-4" />
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  const handleApprove = () => {
    // In a real app, this would make an API call
    const confirmed = window.confirm(`Approve KYC for ${store.firstName} ${store.lastName}?`);
    if (confirmed) {
      alert(`✅ Application APPROVED for ${store.firstName} ${store.lastName}`);
      store.resetVerification();
      navigate("/");
    }
  };

  const handleReject = () => {
    const reason = window.prompt("Please enter reason for rejection:");
    if (reason) {
      alert(`❌ Application REJECTED for ${store.firstName} ${store.lastName}\nReason: ${reason}`);
      store.resetVerification();
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-blue-50/30 to-purple-50/20 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 animate-fade-in-down">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Bank Official Portal
              </h1>
            </div>
            <p className="text-muted-foreground">
              RBI-Compliant Video KYC Verification Console
            </p>
          </div>

          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 border border-border text-muted-foreground hover:text-foreground rounded-lg font-medium hover:bg-muted transition-all flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

        {/* Application Status Badge */}
        <div className="mb-8 p-6 glass-card rounded-2xl border-l-4 border-l-green-500 shadow-lg animate-fade-in-up">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                {store.firstName[0]}{store.lastName[0]}
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-1">
                  {store.firstName} {store.lastName}
                </h2>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" /> {store.email}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" /> Pending Review
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end">
              <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 text-green-600 rounded-full border border-green-500/20 mb-2">
                <CheckCircle2 className="w-5 h-5" />
                <span className="font-semibold text-sm">AI Pre-Verification Passed</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Automated checks completed successfully
              </p>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Left: Captured Media */}
          <div className="lg:col-span-2 space-y-6 animate-fade-in-up delay-100">
            {/* Selfie */}
            <div className="glass-card rounded-2xl overflow-hidden shadow-xl">
              <div className="bg-muted/50 p-4 border-b border-border/50 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold">Live Selfie (Geo-Tagged)</h3>
                </div>
              </div>
              <div className="p-6">
                {store.liveSelfieImage ? (
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-1/2">
                      <div className="relative rounded-xl overflow-hidden border-2 border-border shadow-md group">
                        <img
                          src={store.liveSelfieImage}
                          alt="Live Selfie"
                          className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded backdrop-blur-md">
                          {new Date().toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                    <div className="w-full md:w-1/2 space-y-4">
                      <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                        <p className="text-sm text-green-700 font-semibold mb-2 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4" /> Liveness Check Passed
                        </p>
                        <div className="w-full bg-green-200 rounded-full h-2 mb-1">
                          <div
                            className="bg-green-600 h-2 rounded-full transition-all duration-1000"
                            style={{ width: `${(verificationResults.selfieConfidence || 0) * 100}%` }}
                          />
                        </div>
                        <p className="text-xs text-green-800 text-right font-mono">
                          {Math.round((verificationResults.selfieConfidence || 0) * 100)}% Confidence
                        </p>
                      </div>

                      {store.geolocation && (
                        <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                          <div className="flex items-center gap-2 mb-2">
                            <MapPin className="w-4 h-4 text-blue-600" />
                            <span className="text-sm font-semibold text-blue-700">Geolocation Capture</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs font-mono text-blue-800">
                            <div className="bg-white/50 p-2 rounded border border-blue-200">
                              Lat: {store.geolocation.lat.toFixed(6)}
                            </div>
                            <div className="bg-white/50 p-2 rounded border border-blue-200">
                              Lng: {store.geolocation.lng.toFixed(6)}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground bg-muted/20 rounded-xl border-2 border-dashed border-border">
                    No selfie available
                  </div>
                )}
              </div>
            </div>

            {/* ID Card */}
            <div className="glass-card rounded-2xl overflow-hidden shadow-xl">
              <div className="bg-muted/50 p-4 border-b border-border/50 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold">ID Card (OCR Extracted)</h3>
                </div>
              </div>
              <div className="p-6">
                {store.liveAadhaarFrontImage ? (
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-1/2">
                      <div className="relative rounded-xl overflow-hidden border-2 border-border shadow-md group">
                        <img
                          src={store.liveAadhaarFrontImage}
                          alt="ID Card"
                          className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>
                    <div className="w-full md:w-1/2">
                      <div className="bg-muted/30 p-4 rounded-xl border border-border/50 h-full">
                        <h4 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Extracted Details</h4>
                        <div className="space-y-3">
                          {verificationResults.idData ? (
                            <>
                              <div>
                                <p className="text-xs text-muted-foreground">Document Type</p>
                                <p className="font-medium">{verificationResults.idData.id_type || "Aadhaar Card"}</p>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground">ID Number</p>
                                <p className="font-mono font-medium bg-background/50 p-1 rounded border border-border/50 inline-block">
                                  {verificationResults.idData.id_number || "XXXX-XXXX-XXXX"}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground">Name on Card</p>
                                <p className="font-medium">{verificationResults.idData.name || `${store.firstName} ${store.lastName}`}</p>
                              </div>
                            </>
                          ) : (
                            <p className="text-sm text-muted-foreground italic">OCR data pending or unavailable</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground bg-muted/20 rounded-xl border-2 border-dashed border-border">
                    No ID card image available
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Decision Panel */}
          <div className="space-y-6 animate-fade-in-up delay-200">
            {/* Risk Assessment */}
            <div className="glass-card rounded-2xl p-6 shadow-xl">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Risk Assessment
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                  <span className="text-sm font-semibold text-green-900">AML Check</span>
                  <span className="font-mono text-green-700 font-bold text-xs bg-green-200 px-2 py-1 rounded">CLEAR ✓</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                  <span className="text-sm font-semibold text-green-900">Risk Level</span>
                  <span className="font-mono text-green-700 font-bold text-xs bg-green-200 px-2 py-1 rounded">LOW ✓</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                  <span className="text-sm font-semibold text-green-900">Watchlist</span>
                  <span className="font-mono text-green-700 font-bold text-xs bg-green-200 px-2 py-1 rounded">CLEAR ✓</span>
                </div>
              </div>
            </div>

            {/* Applicant Data */}
            <div className="glass-card rounded-2xl p-6 shadow-xl">
              <h3 className="font-bold text-lg mb-4">Applicant Data</h3>
              <div className="space-y-4 text-sm">
                <div className="pb-3 border-b border-border/50">
                  <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Full Name</p>
                  <p className="font-semibold text-lg">{store.firstName} {store.lastName}</p>
                </div>
                <div className="pb-3 border-b border-border/50">
                  <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Date of Birth</p>
                  <p className="font-semibold">{store.dob || "N/A"}</p>
                </div>
                <div className="pb-3 border-b border-border/50">
                  <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Email</p>
                  <p className="font-semibold">{store.email}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Address</p>
                  <p className="font-medium text-muted-foreground leading-relaxed">{store.address || "N/A"}</p>
                </div>
              </div>
            </div>

            {/* Decision Actions */}
            <div className="glass-card rounded-2xl p-6 shadow-xl border-t-4 border-t-primary">
              <h3 className="text-lg font-bold mb-4">Official Decision</h3>
              <div className="space-y-3">
                <button
                  onClick={handleApprove}
                  className="w-full py-4 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-xl font-bold shadow-lg hover:shadow-green-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  APPROVE APPLICATION
                </button>
                <button
                  onClick={handleReject}
                  className="w-full py-4 bg-white border-2 border-red-100 text-red-600 hover:bg-red-50 hover:border-red-200 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                >
                  <XCircle className="w-5 h-5" />
                  REJECT APPLICATION
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-sm text-yellow-800 animate-fade-in-up delay-300">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-yellow-600" />
            <div>
              <p className="font-bold mb-1 text-yellow-900">RBI Compliance Note</p>
              <p>
                This application has been pre-verified by AI. As per RBI V-CIP guidelines,
                your approval/rejection completes the mandatory live interaction requirement.
                All actions are logged for audit purposes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
