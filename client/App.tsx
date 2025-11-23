import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { KYCFlow } from "./components/KYCFlow";
import { LiveVerificationRoom } from "./components/LiveVerificationRoom";
import { StaffPortal } from "./components/StaffPortal";
import { useVerificationStore } from "./store/verificationStore";
import NotFound from "./pages/NotFound";
import LandingPage from "./pages/LandingPage";

const queryClient = new QueryClient();

// Wrapper component to show KYC Flow or Live Verification based on session status
const KYCRouter = () => {
  const store = useVerificationStore();

  if (store.currentStep === "live-verification" || store.currentStep === "confirmation") {
    return <LiveVerificationRoom />;
  }

  return <KYCFlow />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* RBI V-CIP Main Flow - KYC Consent → Documents → Personal Info → Live Verification */}
          <Route path="/kyc" element={<KYCRouter />} />

          {/* Bank Official Portal - Staff verification console */}
          <Route path="/staff-portal" element={<StaffPortal />} />

          {/* Catch-all 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
