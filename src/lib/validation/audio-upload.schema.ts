import { z } from "zod";

export const MAX_AUDIO_FILE_SIZE = 25 * 1024 * 1024;

export const SUPPORTED_AUDIO_TYPES = {
  "audio/mpeg": "mp3",
  "audio/mp3": "mp3",
  "audio/wav": "wav",
  "audio/x-wav": "wav",
  "audio/mp4": "m4a",
  "audio/x-m4a": "m4a",
} as const;

const supportedExtensions = new Set(["mp3", "wav", "m4a"]);

export const audioUploadSchema = z
  .instanceof(File, { error: "An audio file is required." })
  .refine((file) => file.size > 0, "The audio file is empty.")
  .refine(
    (file) => file.size <= MAX_AUDIO_FILE_SIZE,
    "Audio files must be 25 MB or smaller.",
  )
  .refine(
    (file) => file.type in SUPPORTED_AUDIO_TYPES,
    "Only MP3, WAV, and M4A audio files are supported.",
  )
  .refine((file) => {
    const extension = file.name.split(".").pop()?.toLowerCase();
    return Boolean(extension && supportedExtensions.has(extension));
  }, "The file extension must be .mp3, .wav, or .m4a.");
