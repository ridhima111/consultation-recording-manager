import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function RecordingNotesCard({ notes }: { notes: string }) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="border-b">
        <CardTitle>Consultation notes</CardTitle>
        <CardDescription>The source notes captured for this recording.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
          {notes}
        </p>
      </CardContent>
    </Card>
  );
}
