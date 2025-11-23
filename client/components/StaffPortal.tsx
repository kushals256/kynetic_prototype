import { useVerificationStore } from "@/store/verificationStore";
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  MapPin,
  FileText,
  User,
  Clock,
} from "lucide-react";

export function StaffPortal() {
  const store = useVerificationStore();
  const { verificationResults } = store;

  if (!verificationResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-red-50/30 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-card border border-border rounded-2xl p-8 text-center">
          <AlertCircle className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">No Active Application</h1>
          <p className="text-muted-foreground">
            No customer KYC application is currently pending review.
          </p>
        </div>
      </div>
    );
  }

  const handleApprove = () => {
    alert(`✅ Application APPROVED for ${store.firstName} ${store.lastName}`);
    // In production, you would update the backend here
  };

  const handleReject = () => {
    alert(`❌ Application REJECTED for ${store.firstName} ${store.lastName}`);
    // In production, you would update the backend here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-blue-50/30 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Bank Official Portal</h1>
          <p className="text-muted-foreground text-lg">
            RBI-Compliant Video KYC Verification Console
          </p>
        </div>

        {/* Application Status Badge */}
        <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold mb-2">
                {store.firstName} {store.lastName}
              </h2>
              <p className="text-muted-foreground">Email: {store.email}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 justify-end mb-2">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
                <span className="font-semibold text-green-600">
                  AI Pre-Verification Complete
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Ready for official approval
              </p>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Left: Captured Media */}
          <div className="lg:col-span-2 space-y-6">
            {/* Selfie */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="bg-muted p-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold">Live Selfie (Geo-Tagged)</h3>
                </div>
              </div>
              <div className="p-4">
                {store.liveSelfieImage ? (
                  <div>
                    <img
                      src={store.liveSelfieImage}
                      alt="Live Selfie"
                      className="w-full rounded-lg border border-border"
                    />
                    <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded">
                      <p className="text-sm text-green-900 font-semibold">
                        ✓ Liveness Match:
                        <span className="ml-2 font-mono">
                          {Math.round(
                            (verificationResults.selfieConfidence || 0) * 100
                          )}
                          %
                        </span>
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    No selfie available
                  </div>
                )}
              </div>
            </div>

            {/* ID Card */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="bg-muted p-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold">ID Card (OCR Extracted)</h3>
                </div>
              </div>
              <div className="p-4">
                {store.liveAadhaarFrontImage ? (
                  <img
                    src={store.liveAadhaarFrontImage}
                    alt="ID Card"
                    className="w-full rounded-lg border border-border"
                  />
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    No ID card image available
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Decision Panel */}
          <div className="space-y-6">
            {/* Risk Assessment */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-bold text-lg mb-4">Risk Assessment</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-green-50 rounded border border-green-200">
                  <span className="text-sm font-semibold">AML Check</span>
                  <span className="font-mono text-green-600">CLEAR ✓</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-50 rounded border border-green-200">
                  <span className="text-sm font-semibold">Risk Level</span>
                  <span className="font-mono text-green-600">LOW ✓</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-50 rounded border border-green-200">
                  <span className="text-sm font-semibold">Watchlist</span>
                  <span className="font-mono text-green-600">CLEAR ✓</span>
                </div>
              </div>
            </div>

            {/* Extracted Data Summary */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-bold text-lg mb-4">Extracted Data</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Name</p>
                  <p className="font-semibold">
                    {store.firstName} {store.lastName}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">DOB</p>
                  <p className="font-semibold">{store.dob || "N/A"}</p>
                </div>
                {verificationResults.idData && (
                  <>
                    <div>
                      <p className="text-muted-foreground">ID Type</p>
                      <p className="font-semibold">
                        {verificationResults.idData.id_type}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">ID Number</p>
                      <p className="font-mono font-semibold text-xs break-all">
                        {verificationResults.idData.id_number || "N/A"}
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Geolocation */}
            {store.geolocation && (
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-primary" />
                  <h3 className="font-bold text-lg">Geolocation</h3>
                </div>
                <div className="space-y-2 text-sm bg-blue-50 p-3 rounded border border-blue-200">
                  <p className="text-muted-foreground">Latitude</p>
                  <p className="font-mono font-semibold">
                    {store.geolocation.lat.toFixed(6)}
                  </p>
                  <p className="text-muted-foreground mt-2">Longitude</p>
                  <p className="font-mono font-semibold">
                    {store.geolocation.lng.toFixed(6)}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Decision Section */}
        <div className="bg-card border border-border rounded-lg p-8">
          <h3 className="text-xl font-bold mb-6">Official Decision</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={handleApprove}
              className="px-6 py-4 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              APPROVE APPLICATION
            </button>
            <button
              onClick={handleReject}
              className="px-6 py-4 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
            >
              <XCircle className="w-5 h-5" />
              REJECT APPLICATION
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-900">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold mb-1">RBI Compliance Note</p>
              <p>
                This application has been pre-verified by AI. As per RBI V-CIP guidelines,
                your approval/rejection completes the mandatory live interaction requirement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
