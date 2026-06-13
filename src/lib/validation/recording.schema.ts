import { z } from "zod";

const requiredText = (field: string, maxLength: number) =>
  z
    .string()
    .trim()
    .min(1, `${field} is required.`)
    .max(maxLength, `${field} must be ${maxLength} characters or fewer.`);

const optionalUrl = z
  .union([z.string().trim().url("Audio URL must be a valid URL."), z.literal(""), z.null()])
  .optional()
  .transform((value) => value || null);

export const recordingIdSchema = z.string().cuid("Recording ID is invalid.");

export const createRecordingSchema = z
  .object({
    title: requiredText("Title", 160),
    consultantName: requiredText("Consultant name", 120),
    clientName: requiredText("Client name", 120),
    date: z.coerce.date({ error: "Date must be valid." }),
    duration: z.coerce
      .number()
      .int("Duration must be a whole number of minutes.")
      .positive("Duration must be at least 1 minute.")
      .max(1_440, "Duration cannot exceed 1,440 minutes."),
    notes: requiredText("Notes", 50_000),
    audioUrl: optionalUrl,
  })
  .strict();

export const updateRecordingSchema = createRecordingSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided.",
  });

export const recordingSearchSchema = z
  .string()
  .trim()
  .min(1, "Search query is required.")
  .max(200, "Search query must be 200 characters or fewer.");
