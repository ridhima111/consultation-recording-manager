import { Sparkles } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { RecordingResponse } from "@/types/api";

export function RecordingDetailsCard({
  recording,
}: {
  recording: RecordingResponse;
}) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="border-b">
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-muted-foreground" aria-hidden="true" />
          <CardTitle>AI insights</CardTitle>
        </div>
        <CardDescription>
          Automatically generated from the consultation notes.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <section aria-labelledby="ai-summary-heading">
          <h2 id="ai-summary-heading" className="text-sm font-semibold">
            Summary
          </h2>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
            {recording.aiSummary || "No summary is available."}
          </p>
        </section>
        <section aria-labelledby="action-items-heading">
          <h2 id="action-items-heading" className="text-sm font-semibold">
            Action items
          </h2>
          {recording.actionItems.length > 0 ? (
            <ul className="mt-3 space-y-2">
              {recording.actionItems.map((item, index) => (
                <li key={`${item}-${index}`} className="flex gap-3 text-sm leading-6">
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground"
                    aria-hidden="true"
                  />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">
              No action items were identified.
            </p>
          )}
        </section>
      </CardContent>
    </Card>
  );
}
