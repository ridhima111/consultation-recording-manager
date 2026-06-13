import type { Prisma, PrismaClient } from "@/generated/prisma/client";
import type {
  CreateRecordingData,
  Recording,
  RecordingRepository,
  UpdateRecordingData,
} from "@/types/recording";

export type RecordingDatabase = Pick<PrismaClient, "recording">;

export class PrismaRecordingRepository implements RecordingRepository {
  constructor(private readonly db: RecordingDatabase) {}

  findAll(): Promise<Recording[]> {
    return this.db.recording.findMany({
      orderBy: [{ date: "desc" }, { createdAt: "desc" }],
    });
  }

  findById(id: string): Promise<Recording | null> {
    return this.db.recording.findUnique({
      where: { id },
    });
  }

  create(data: CreateRecordingData): Promise<Recording> {
    return this.db.recording.create({ data });
  }

  update(id: string, data: UpdateRecordingData): Promise<Recording> {
    return this.db.recording.update({
      where: { id },
      data,
    });
  }

  delete(id: string): Promise<Recording> {
    return this.db.recording.delete({
      where: { id },
    });
  }

  search(query: string): Promise<Recording[]> {
    const terms = query.split(/\s+/).filter(Boolean);

    return this.db.recording.findMany({
      where: {
        AND: terms.map((term) => this.buildSearchTermFilter(term)),
      },
      orderBy: [{ date: "desc" }, { createdAt: "desc" }],
    });
  }

  private buildSearchTermFilter(term: string): Prisma.RecordingWhereInput {
    // SQLite's LIKE-backed `contains` is case-insensitive for ASCII text.
    // Providers that expose QueryMode can add `mode: "insensitive"` here.
    const contains = { contains: term };

    return {
      OR: [
        { title: contains },
        { consultantName: contains },
        { clientName: contains },
        { notes: contains },
        { aiSummary: contains },
        { actionItems: contains },
      ],
    };
  }
}
