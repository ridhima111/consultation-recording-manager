import { NextResponse } from "next/server";
import { ZodError } from "zod";

import { RecordingNotFoundError } from "@/services/recording.service";
import type {
  ApiErrorCode,
  ApiErrorResponse,
  ApiSuccessResponse,
  ApiValidationIssue,
} from "@/types/api";

export class InvalidJsonError extends Error {
  constructor() {
    super("Request body must contain valid JSON.");
    this.name = "InvalidJsonError";
  }
}

export const parseJsonBody = async (request: Request): Promise<unknown> => {
  try {
    return await request.json();
  } catch {
    throw new InvalidJsonError();
  }
};

export const successResponse = <T>(data: T, status = 200) =>
  NextResponse.json<ApiSuccessResponse<T>>(
    {
      success: true,
      data,
    },
    { status },
  );

export const errorResponse = (
  code: ApiErrorCode,
  message: string,
  status: number,
  details?: ApiValidationIssue[],
) =>
  NextResponse.json<ApiErrorResponse>(
    {
      success: false,
      error: {
        code,
        message,
        ...(details && { details }),
      },
    },
    { status },
  );

export const handleApiError = (error: unknown) => {
  if (error instanceof ZodError) {
    return errorResponse(
      "VALIDATION_ERROR",
      "Request validation failed.",
      400,
      error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
    );
  }

  if (error instanceof InvalidJsonError) {
    return errorResponse("INVALID_JSON", error.message, 400);
  }

  if (error instanceof RecordingNotFoundError) {
    return errorResponse("NOT_FOUND", error.message, 404);
  }

  console.error("Unhandled API error:", error);

  return errorResponse(
    "INTERNAL_SERVER_ERROR",
    "An unexpected error occurred.",
    500,
  );
};
