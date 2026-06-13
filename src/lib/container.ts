import { prisma } from "@/lib/prisma";
import { PrismaRecordingRepository } from "@/repositories/recording.repository";
import { AiInsightService } from "@/services/ai-insight.service";
import { RecordingService } from "@/services/recording.service";

const recordingRepository = new PrismaRecordingRepository(prisma);
const aiInsightService = new AiInsightService();

export const recordingService = new RecordingService(
  recordingRepository,
  aiInsightService,
);
