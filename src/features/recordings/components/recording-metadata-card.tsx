import { format } from "date-fns";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { RecordingResponse } from "@/types/api";

export function RecordingMetadataCard({
  recording,
}: {
  recording: RecordingResponse;
}) {
  const metadata = [
    ["Consultant", recording.consultantName],
    ["Client", recording.clientName],
    ["Consultation date", format(new Date(recording.date), "PPP 'at' p")],
    ["Duration", `${recording.duration} minutes`],
    ["Created", format(new Date(recording.createdAt), "PPP 'at' p")],
    ["Updated", format(new Date(recording.updatedAt), "PPP 'at' p")],
  ];

  return (
    <Card className="shadow-sm">
      <CardHeader className="border-b">
        <CardTitle>Metadata</CardTitle>
        <CardDescription>Recording and consultation details.</CardDescription>
      </CardHeader>
      <CardContent>
        <dl className="grid gap-5 sm:grid-cols-2">
          {metadata.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {label}
              </dt>
              <dd className="mt-1 text-sm font-medium">{value}</dd>
            </div>
          ))}
          {recording.audioUrl && (
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Audio URL
              </dt>
              <dd className="mt-1 truncate text-sm">
                <a
                  href={recording.audioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4 hover:text-muted-foreground"
                >
                  {recording.audioUrl}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </CardContent>
    </Card>
  );
}
