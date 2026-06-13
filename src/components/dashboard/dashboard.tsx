"use client";

import { Clock3, FileAudio, Upload } from "lucide-react";

import { EmptyState } from "@/components/dashboard/empty-state";
import { LoadingSkeleton } from "@/components/dashboard/loading-skeleton";
import { RecentRecordingsTable } from "@/components/dashboard/recent-recordings-table";
import { StatsCard } from "@/components/dashboard/stats-card";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRecordings } from "@/hooks/use-recordings";

const RECENT_UPLOAD_WINDOW_MS = 7 * 24 * 60 * 60 * 1_000;

export function Dashboard() {
  const {
    data: recordings,
    dataUpdatedAt,
    error,
    isLoading,
    refetch,
    isFetching,
  } = useRecordings();

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (error || !recordings) {
    return (
      <Card role="alert" className="border-destructive/30 shadow-sm">
        <CardHeader>
          <CardTitle>Unable to load dashboard</CardTitle>
          <CardDescription>
            {error instanceof Error
              ? error.message
              : "The recordings service could not be reached."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={() => void refetch()} disabled={isFetching}>
            {isFetching ? "Retrying..." : "Try again"}
          </Button>
        </CardContent>
      </Card>
    );
  }

  const totalDuration = recordings.reduce(
    (total, recording) => total + recording.duration,
    0,
  );
  const recentThreshold = dataUpdatedAt - RECENT_UPLOAD_WINDOW_MS;
  const recentUploads = recordings.filter(
    (recording) => new Date(recording.createdAt).getTime() >= recentThreshold,
  ).length;
  const recentRecordings = recordings.slice(0, 5);

  return (
    <div className="space-y-6">
      <section
        aria-label="Recording statistics"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        <StatsCard
          title="Total Recordings"
          value={recordings.length.toLocaleString()}
          description="All consultations in your workspace"
          icon={FileAudio}
        />
        <StatsCard
          title="Total Duration"
          value={totalDuration.toLocaleString()}
          description="Minutes across all recordings"
          icon={Clock3}
        />
        <StatsCard
          title="Recent Uploads"
          value={recentUploads.toLocaleString()}
          description="Recordings added in the last 7 days"
          icon={Upload}
        />
      </section>

      {recentRecordings.length > 0 ? (
        <RecentRecordingsTable recordings={recentRecordings} />
      ) : (
        <EmptyState />
      )}
    </div>
  );
}
