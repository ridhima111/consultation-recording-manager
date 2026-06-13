import type { z } from "zod";

import type { Recording as PrismaRecording } from "@/generated/prisma/client";
import type {
  createRecordingSchema,
  updateRecordingSchema,
} from "@/lib/validation/recording.schema";

export type Recording = PrismaRecording;

export type CreateRecordingInput = z.infer<typeof createRecordingSchema>;

export type UpdateRecordingInput = z.infer<typeof updateRecordingSchema>;

export interface RecordingRepository {
  findAll(): Promise<Recording[]>;
  findById(id: string): Promise<Recording | null>;
  create(data: CreateRecordingData): Promise<Recording>;
  update(id: string, data: UpdateRecordingData): Promise<Recording>;
  delete(id: string): Promise<Recording>;
  search(query: string): Promise<Recording[]>;
}

export type CreateRecordingData = CreateRecordingInput & {
  aiSummary: string;
  actionItems: string;
};

export type UpdateRecordingData = UpdateRecordingInput & {
  aiSummary?: string;
  actionItems?: string;
};

export interface AiInsights {
  summary: string;
  actionItems: string[];
}
