import { format } from "date-fns";
import { Eye, Pencil } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { RecordingResponse } from "@/types/api";

export function RecordingsTable({
  recordings,
}: {
  recordings: RecordingResponse[];
}) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="border-b">
        <CardTitle>All recordings</CardTitle>
        <CardDescription>
          {recordings.length} {recordings.length === 1 ? "recording" : "recordings"} found
        </CardDescription>
      </CardHeader>
      <CardContent className="px-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-4 sm:pl-6">Title</TableHead>
              <TableHead>Consultant</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead className="pr-4 text-right sm:pr-6">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recordings.map((recording) => (
              <TableRow key={recording.id}>
                <TableCell className="max-w-64 truncate py-4 pl-4 font-medium sm:pl-6">
                  {recording.title}
                </TableCell>
                <TableCell>{recording.consultantName}</TableCell>
                <TableCell>{recording.clientName}</TableCell>
                <TableCell>
                  <time dateTime={recording.date}>
                    {format(new Date(recording.date), "MMM d, yyyy")}
                  </time>
                </TableCell>
                <TableCell className="tabular-nums">{recording.duration} min</TableCell>
                <TableCell className="pr-4 text-right sm:pr-6">
                  <div className="flex justify-end gap-1">
                    <Button asChild variant="ghost" size="icon-sm">
                      <Link href={`/recordings/${recording.id}`} aria-label={`View ${recording.title}`}>
                        <Eye />
                      </Link>
                    </Button>
                    <Button asChild variant="ghost" size="icon-sm">
                      <Link href={`/recordings/${recording.id}/edit`} aria-label={`Edit ${recording.title}`}>
                        <Pencil />
                      </Link>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
