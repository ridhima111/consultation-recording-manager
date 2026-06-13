import type { NextRequest } from "next/server";

import {
  handleApiError,
  parseJsonBody,
  successResponse,
} from "@/lib/api-response";
import { recordingService } from "@/lib/container";
import { toRecordingResponse } from "@/lib/recording-response";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    const search = request.nextUrl.searchParams.get("search")?.trim();
    const recordings = search
      ? await recordingService.search(search)
      : await recordingService.findAll();

    return successResponse(recordings.map(toRecordingResponse));
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const recording = await recordingService.create(await parseJsonBody(request));

    return successResponse(toRecordingResponse(recording), 201);
  } catch (error) {
    return handleApiError(error);
  }
}
