/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * Backend API Response Types
 */
export interface BackendHealthResponse {
  status: string;
}

export interface FaceVerificationResponse {
  status: "success" | "error" | "fail";
  match?: boolean;
  confidence_score?: number;
  message?: string;
}

export interface OCRResponse {
  status: "success" | "error";
  data?: {
    raw_text: string[];
    id_type: string;
    id_number: string | null;
    dob: string | null;
  };
  message?: string;
}

