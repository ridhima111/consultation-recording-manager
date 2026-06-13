import type { Recording } from "@/types/recording";

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: ApiErrorCode;
    message: string;
    details?: ApiValidationIssue[];
  };
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export type ApiErrorCode =
  | "INVALID_JSON"
  | "NOT_FOUND"
  | "VALIDATION_ERROR"
  | "INTERNAL_SERVER_ERROR";

export interface ApiValidationIssue {
  path: string;
  message: string;
}

export interface AudioUploadResponse {
  audioUrl: string;
  fileName: string;
}

export type RecordingResponse = Omit<
  Recording,
  "actionItems" | "createdAt" | "date" | "updatedAt"
> & {
  actionItems: string[];
  createdAt: string;
  date: string;
  updatedAt: string;
};
