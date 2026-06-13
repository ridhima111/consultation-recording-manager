"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { RecordingForm } from "@/features/recordings/components/recording-form";
import type { RecordingFormValues } from "@/features/recordings/recording-form.schema";
import { useCreateRecording } from "@/hooks/use-recordings";

export default function NewRecordingPage() {
  const router = useRouter();
  const mutation = useCreateRecording();

  const createRecording = async (values: RecordingFormValues) => {
    try {
      const recording = await mutation.mutateAsync(values);
      toast.success("Recording created");
      router.push(`/recordings/${recording.id}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to create recording.");
    }
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <DashboardHeader />
      <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-medium text-muted-foreground">Recordings</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">New recording</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Add consultation details and notes. AI insights are generated automatically.
          </p>
        </div>
        <RecordingForm
          onSubmit={createRecording}
          isSubmitting={mutation.isPending}
          submitLabel="Create recording"
          description="Enter the consultation metadata and source notes."
          cancelHref="/recordings"
        />
      </main>
    </div>
  );
}
