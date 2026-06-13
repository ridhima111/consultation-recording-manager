import type { NextRequest } from "next/server";

import {
  handleApiError,
  parseJsonBody,
  successResponse,
} from "@/lib/api-response";
import { recordingService } from "@/lib/container";
import { toRecordingResponse } from "@/lib/recording-response";

export const runtime = "nodejs";

interface RecordingRouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(
  _request: NextRequest,
  context: RecordingRouteContext,
) {
  try {
    const { id } = await context.params;
    const recording = await recordingService.findById(id);

    return successResponse(toRecordingResponse(recording));
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(
  request: NextRequest,
  context: RecordingRouteContext,
) {
  try {
    const { id } = await context.params;
    const recording = await recordingService.update(
      id,
      await parseJsonBody(request),
    );

    return successResponse(toRecordingResponse(recording));
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(
  _request: NextRequest,
  context: RecordingRouteContext,
) {
  try {
    const { id } = await context.params;
    const recording = await recordingService.delete(id);

    return successResponse(toRecordingResponse(recording));
  } catch (error) {
    return handleApiError(error);
  }
}
