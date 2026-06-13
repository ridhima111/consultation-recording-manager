import type { AiInsights } from "@/types/recording";

const ACTION_PATTERN =
  /\b(action|assign|call|email|follow up|prepare|review|schedule|send|share|submit|update|will|todo|to-do|next step)\b/i;

const cleanSentence = (sentence: string) =>
  sentence
    .replace(/^[\s\-*\u2022\d.)]+/, "")
    .replace(/^(consultant|client|speaker \d+)\s*:\s*/i, "")
    .replace(/\s+/g, " ")
    .trim();

const toSentences = (notes: string) =>
  notes
    .split(/(?<=[.!?])\s+|\n+/)
    .map(cleanSentence)
    .filter((sentence) => sentence.length > 0);

export class AiInsightService {
  generateSummary(notes: string): string {
    const sentences = toSentences(notes);
    const highlights = sentences
      .filter((sentence) => !ACTION_PATTERN.test(sentence))
      .slice(0, 3);
    const selected = highlights.length > 0 ? highlights : sentences.slice(0, 3);

    if (selected.length === 0) {
      return "No substantive consultation notes were provided.";
    }

    return `The consultation covered ${selected
      .map((sentence) => sentence.replace(/[.!?]+$/, ""))
      .join("; ")
      .replace(/^./, (character) => character.toLowerCase())}.`;
  }

  extractActionItems(notes: string): string[] {
    const actions = toSentences(notes)
      .filter((sentence) => ACTION_PATTERN.test(sentence))
      .map((sentence) => sentence.replace(/[.!?]+$/, ""))
      .slice(0, 5);

    return actions.length > 0
      ? actions
      : ["Review the consultation notes and confirm whether follow-up is needed"];
  }

  generateInsights(notes: string): AiInsights {
    return {
      summary: this.generateSummary(notes),
      actionItems: this.extractActionItems(notes),
    };
  }
}
