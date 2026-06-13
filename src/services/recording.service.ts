import { Prisma } from "@/generated/prisma/client";
import { serializeActionItems } from "@/lib/action-items";
import {
  createRecordingSchema,
  recordingIdSchema,
  recordingSearchSchema,
  updateRecordingSchema,
} from "@/lib/validation/recording.schema";
import type { AiInsightService } from "@/services/ai-insight.service";
import type {
  Recording,
  RecordingRepository,
} from "@/types/recording";

export class RecordingNotFoundError extends Error {
  constructor(id: string) {
    super(`Recording with ID "${id}" was not found.`);
    this.name = "RecordingNotFoundError";
  }
}

export class RecordingService {
  constructor(
    private readonly repository: RecordingRepository,
    private readonly insights: AiInsightService,
  ) {}

  findAll(): Promise<Recording[]> {
    return this.repository.findAll();
  }

  async findById(id: string): Promise<Recording> {
    const validId = recordingIdSchema.parse(id);
    const recording = await this.repository.findById(validId);

    if (!recording) {
      throw new RecordingNotFoundError(validId);
    }

    return recording;
  }

  create(input: unknown): Promise<Recording> {
    const data = createRecordingSchema.parse(input);
    const generated = this.insights.generateInsights(data.notes);

    return this.repository.create({
      ...data,
      aiSummary: generated.summary,
      actionItems: serializeActionItems(generated.actionItems),
    });
  }

  async update(id: string, input: unknown): Promise<Recording> {
    const validId = recordingIdSchema.parse(id);
    const data = updateRecordingSchema.parse(input);

    await this.ensureExists(validId);

    if (data.notes === undefined) {
      return this.updateOrThrow(validId, data);
    }

    const generated = this.insights.generateInsights(data.notes);

    return this.updateOrThrow(validId, {
      ...data,
      aiSummary: generated.summary,
      actionItems: serializeActionItems(generated.actionItems),
    });
  }

  async delete(id: string): Promise<Recording> {
    const validId = recordingIdSchema.parse(id);

    await this.ensureExists(validId);

    try {
      return await this.repository.delete(validId);
    } catch (error) {
      this.handleNotFound(error, validId);
      throw error;
    }
  }

  search(query: string): Promise<Recording[]> {
    return this.repository.search(recordingSearchSchema.parse(query));
  }

  private async ensureExists(id: string): Promise<void> {
    if (!(await this.repository.findById(id))) {
      throw new RecordingNotFoundError(id);
    }
  }

  private async updateOrThrow(
    id: string,
    data: Parameters<RecordingRepository["update"]>[1],
  ): Promise<Recording> {
    try {
      return await this.repository.update(id, data);
    } catch (error) {
      this.handleNotFound(error, id);
      throw error;
    }
  }

  private handleNotFound(error: unknown, id: string): void {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      throw new RecordingNotFoundError(id);
    }
  }
}
