import { deserializeActionItems } from "@/lib/action-items";
import type { RecordingResponse } from "@/types/api";
import type { Recording } from "@/types/recording";

export const toRecordingResponse = (recording: Recording): RecordingResponse => ({
  ...recording,
  actionItems: deserializeActionItems(recording.actionItems),
  createdAt: recording.createdAt.toISOString(),
  date: recording.date.toISOString(),
  updatedAt: recording.updatedAt.toISOString(),
});
