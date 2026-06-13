"use client";

import { ArrowLeft, Pencil } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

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
import { DeleteRecordingDialog } from "@/features/recordings/components/delete-recording-dialog";
import { RecordingDetailsCard } from "@/features/recordings/components/recording-details-card";
import { RecordingMetadataCard } from "@/features/recordings/components/recording-metadata-card";
import { RecordingNotesCard } from "@/features/recordings/components/recording-notes-card";
import { useRecording } from "@/hooks/use-recordings";

export default function RecordingDetailsPage() {
  const params = useParams<{ id: string }>();
  const { data: recording, error, isLoading, isFetching, refetch } = useRecording(
    params.id,
  );

  return (
    <div className="min-h-screen bg-muted/30">
      <DashboardHeader />
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {isLoading ? (
          <LoadingSkeleton />
        ) : error || !recording ? (
          <Card role="alert" className="border-destructive/30 shadow-sm">
            <CardHeader>
              <CardTitle>Unable to load recording</CardTitle>
              <CardDescription>
                {error instanceof Error ? error.message : "This recording is unavailable."}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex gap-2">
              <Button asChild variant="outline">
                <Link href="/recordings">Back to recordings</Link>
              </Button>
              <Button onClick={() => void refetch()} disabled={isFetching}>
                {isFetching ? "Retrying..." : "Try again"}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0">
                <Button asChild variant="ghost" className="-ml-2 mb-3">
                  <Link href="/recordings">
                    <ArrowLeft />
                    Back to recordings
                  </Link>
                </Button>
                <p className="text-sm font-medium text-muted-foreground">Recording details</p>
                <h1 className="mt-1 break-words text-3xl font-semibold tracking-tight">
                  {recording.title}
                </h1>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button asChild variant="outline">
                  <Link href={`/recordings/${recording.id}/edit`}>
                    <Pencil />
                    Edit
                  </Link>
                </Button>
                <DeleteRecordingDialog id={recording.id} title={recording.title} />
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,1fr)]">
              <div className="space-y-6">
                <RecordingDetailsCard recording={recording} />
                <RecordingNotesCard notes={recording.notes} />
              </div>
              <RecordingMetadataCard recording={recording} />
            </div>
          </>
        )}
      </main>
    </div>
  );
}
