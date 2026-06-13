import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { handleApiError, successResponse } from "@/lib/api-response";
import {
  audioUploadSchema,
  SUPPORTED_AUDIO_TYPES,
} from "@/lib/validation/audio-upload.schema";
import type { AudioUploadResponse } from "@/types/api";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = audioUploadSchema.parse(formData.get("file"));
    const extension =
      SUPPORTED_AUDIO_TYPES[file.type as keyof typeof SUPPORTED_AUDIO_TYPES];
    const fileName = `${randomUUID()}.${extension}`;
    const uploadsDirectory = path.join(process.cwd(), "public", "uploads");

    await mkdir(uploadsDirectory, { recursive: true });
    await writeFile(
      path.join(uploadsDirectory, fileName),
      Buffer.from(await file.arrayBuffer()),
    );

    return successResponse<AudioUploadResponse>(
      {
        audioUrl: `/uploads/${fileName}`,
        fileName: file.name,
      },
      201,
    );
  } catch (error) {
    return handleApiError(error);
  }
}
