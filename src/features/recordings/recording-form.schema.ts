import { z } from "zod";

export const recordingFormSchema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(160),
  consultantName: z.string().trim().min(1, "Consultant name is required.").max(120),
  clientName: z.string().trim().min(1, "Client name is required.").max(120),
  date: z
    .string()
    .min(1, "Date is required.")
    .refine((value) => !Number.isNaN(new Date(value).getTime()), "Date must be valid."),
  duration: z
    .number({ error: "Duration is required." })
    .int("Duration must be a whole number of minutes.")
    .min(1, "Duration must be at least 1 minute.")
    .max(1_440, "Duration cannot exceed 1,440 minutes."),
  notes: z.string().trim().min(1, "Notes are required.").max(50_000),
  audioUrl: z
    .union([z.string().trim().url("Audio URL must be valid."), z.literal("")]),
});

export type RecordingFormValues = z.infer<typeof recordingFormSchema>;
