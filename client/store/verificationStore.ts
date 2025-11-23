import { create } from 'zustand';

export type VerificationStep =
  | 'consent'
  | 'document-upload'
  | 'personal-info'
  | 'language-select'
  | 'pre-verification-check'
  | 'live-verification'
  | 'confirmation';

export type Language = 'en' | 'hi';

interface VerificationResult {
  selfieMatch: boolean;
  selfieConfidence?: number;
  idMatch: boolean;
  idConfidence?: number;
  idData?: {
    id_type: string;
    id_number: string | null;
    dob: string | null;
  };
  verificationStatus: 'pending' | 'success' | 'failed';
  message?: string;
}

interface VerificationState {
  // Consent & Personal Info
  consentGiven: boolean;
  firstName: string;
  lastName: string;
  email: string;
  dob: string;
  address: string;

  // Language preference
  language: Language;

  // Uploaded files (before live verification)
  uploadedPAN: File | null;
  uploadedAadhaarFront: File | null;
  uploadedAadhaarBack: File | null;
  uploadedSelfie: File | null;

  // Live session data (during video KYC)
  currentStep: VerificationStep;
  liveSelfieImage: string | null;
  liveAadhaarFrontImage: string | null;
  liveAadhaarBackImage: string | null;
  isSpeaking: boolean;
  geolocation: { lat: number; lng: number } | null;

  // Verification results
  verificationResults: VerificationResult | null;
  isSessionActive: boolean;
  sessionStartTime: number | null;
  verificationStatus: 'idle' | 'in-progress' | 'completed' | 'failed';

  // Actions
  setConsent: (given: boolean) => void;
  setPersonalInfo: (firstName: string, lastName: string, email: string, dob: string, address: string) => void;
  setLanguage: (lang: Language) => void;
  setUploadedDocuments: (pan: File | null, aadhaarFront: File | null, aadhaarBack: File | null, selfie: File | null) => void;
  setCurrentStep: (step: VerificationStep) => void;
  setLiveSelfieImage: (image: string | null) => void;
  setLiveAadhaarFrontImage: (image: string | null) => void;
  setLiveAadhaarBackImage: (image: string | null) => void;
  setIsSpeaking: (speaking: boolean) => void;
  setGeolocation: (location: { lat: number; lng: number } | null) => void;
  setVerificationResults: (results: VerificationResult) => void;
  setVerificationStatus: (status: 'idle' | 'in-progress' | 'completed' | 'failed') => void;
  startSession: () => void;
  endSession: () => void;
  resetVerification: () => void;
}

const generateCode = (): string => {
  return Math.floor(Math.random() * 900000 + 100000).toString();
};

export const useVerificationStore = create<VerificationState>((set) => ({
  consentGiven: false,
  firstName: '',
  lastName: '',
  email: '',
  dob: '',
  address: '',
  language: 'en',
  uploadedPAN: null,
  uploadedAadhaarFront: null,
  uploadedAadhaarBack: null,
  uploadedSelfie: null,
  currentStep: 'consent',
  liveSelfieImage: null,
  liveAadhaarFrontImage: null,
  liveAadhaarBackImage: null,
  isSpeaking: false,
  geolocation: null,
  verificationResults: null,
  isSessionActive: false,
  sessionStartTime: null,
  verificationStatus: 'idle',

  setConsent: (consentGiven) => set({ consentGiven }),

  setPersonalInfo: (firstName, lastName, email, dob, address) =>
    set({ firstName, lastName, email, dob, address }),

  setLanguage: (language) => set({ language }),

  setUploadedDocuments: (uploadedPAN, uploadedAadhaarFront, uploadedAadhaarBack, uploadedSelfie) =>
    set({ uploadedPAN, uploadedAadhaarFront, uploadedAadhaarBack, uploadedSelfie }),

  setCurrentStep: (currentStep) => set({ currentStep }),

  setLiveSelfieImage: (liveSelfieImage) => set({ liveSelfieImage }),

  setLiveAadhaarFrontImage: (liveAadhaarFrontImage) => set({ liveAadhaarFrontImage }),

  setLiveAadhaarBackImage: (liveAadhaarBackImage) => set({ liveAadhaarBackImage }),

  setIsSpeaking: (isSpeaking) => set({ isSpeaking }),

  setGeolocation: (geolocation) => set({ geolocation }),

  setVerificationResults: (verificationResults) =>
    set({ verificationResults }),

  setVerificationStatus: (verificationStatus) => set({ verificationStatus }),

  startSession: () =>
    set({
      isSessionActive: true,
      sessionStartTime: Date.now(),
      currentStep: 'live-verification',
      verificationStatus: 'in-progress',
    }),

  endSession: () =>
    set({
      isSessionActive: false,
      currentStep: 'confirmation',
      verificationStatus: 'completed',
    }),

  resetVerification: () =>
    set({
      consentGiven: false,
      firstName: '',
      lastName: '',
      email: '',
      dob: '',
      address: '',
      language: 'en',
      uploadedPAN: null,
      uploadedAadhaarFront: null,
      uploadedAadhaarBack: null,
      uploadedSelfie: null,
      currentStep: 'consent',
      liveSelfieImage: null,
      liveAadhaarFrontImage: null,
      liveAadhaarBackImage: null,
      isSpeaking: false,
      geolocation: null,
      verificationResults: null,
      isSessionActive: false,
      sessionStartTime: null,
      verificationStatus: 'idle',
    }),
}));
