"use client";

import { format } from "date-fns";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { LoadingSkeleton } from "@/components/dashboard/loading-skeleton";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RecordingForm } from "@/features/recordings/components/recording-form";
import type { RecordingFormValues } from "@/features/recordings/recording-form.schema";
import { useRecording, useUpdateRecording } from "@/hooks/use-recordings";

export default function EditRecordingPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const recordingQuery = useRecording(params.id);
  const mutation = useUpdateRecording(params.id);

  const updateRecording = async (values: RecordingFormValues) => {
    try {
      await mutation.mutateAsync(values);
      toast.success("Recording updated");
      router.push(`/recordings/${params.id}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to update recording.");
    }
  };

  const recording = recordingQuery.data;

  return (
    <div className="min-h-screen bg-muted/30">
      <DashboardHeader />
      <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {recordingQuery.isLoading ? (
          <LoadingSkeleton />
        ) : recordingQuery.error || !recording ? (
          <Card role="alert" className="border-destructive/30 shadow-sm">
            <CardHeader>
              <CardTitle>Unable to edit recording</CardTitle>
              <CardDescription>
                {recordingQuery.error instanceof Error
                  ? recordingQuery.error.message
                  : "This recording is unavailable."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => void recordingQuery.refetch()}>Try again</Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="mb-8">
              <p className="text-sm font-medium text-muted-foreground">Recordings</p>
              <h1 className="mt-1 text-3xl font-semibold tracking-tight">Edit recording</h1>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Updating notes will regenerate the AI summary and action items.
              </p>
            </div>
            <RecordingForm
              defaultValues={{
                title: recording.title,
                consultantName: recording.consultantName,
                clientName: recording.clientName,
                date: format(new Date(recording.date), "yyyy-MM-dd'T'HH:mm"),
                duration: recording.duration,
                notes: recording.notes,
                audioUrl: recording.audioUrl ?? "",
              }}
              onSubmit={updateRecording}
              isSubmitting={mutation.isPending}
              submitLabel="Save changes"
              description="Update consultation metadata or source notes."
              cancelHref={`/recordings/${recording.id}`}
            />
          </>
        )}
      </main>
    </div>
  );
}
