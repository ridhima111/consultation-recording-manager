"use client";

import { FileAudio, SearchX } from "lucide-react";
import { useDeferredValue, useState } from "react";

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
import { RecordingsTable } from "@/features/recordings/components/recordings-table";
import { RecordingsToolbar } from "@/features/recordings/components/recordings-toolbar";
import { useRecordings } from "@/hooks/use-recordings";

export default function RecordingsPage() {
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search.trim());
  const { data: recordings, error, isLoading, isFetching, refetch } = useRecordings(
    deferredSearch,
  );

  return (
    <div className="min-h-screen bg-muted/30">
      <DashboardHeader />
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-medium text-muted-foreground">Workspace</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
            Recordings
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Search, review, and manage every consultation recording.
          </p>
        </div>

        <div className="space-y-5">
          <RecordingsToolbar search={search} onSearchChange={setSearch} />

          {isLoading ? (
            <LoadingSkeleton />
          ) : error || !recordings ? (
            <Card role="alert" className="border-destructive/30 shadow-sm">
              <CardHeader>
                <CardTitle>Unable to load recordings</CardTitle>
                <CardDescription>
                  {error instanceof Error ? error.message : "Please try again."}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button onClick={() => void refetch()} disabled={isFetching}>
                  {isFetching ? "Retrying..." : "Try again"}
                </Button>
              </CardContent>
            </Card>
          ) : recordings.length > 0 ? (
            <RecordingsTable recordings={recordings} />
          ) : (
            <Card className="border-dashed py-12 text-center shadow-sm">
              <CardHeader className="items-center">
                <div className="mb-3 flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                  {search ? <SearchX /> : <FileAudio />}
                </div>
                <CardTitle>
                  {search ? "No matching recordings" : "No recordings yet"}
                </CardTitle>
                <CardDescription className="max-w-md">
                  {search
                    ? "Try a different title, consultant, or client name."
                    : "Create your first consultation recording to get started."}
                </CardDescription>
              </CardHeader>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
