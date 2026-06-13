import { format } from "date-fns";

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

interface RecentRecordingsTableProps {
  recordings: RecordingResponse[];
}

export function RecentRecordingsTable({
  recordings,
}: RecentRecordingsTableProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="border-b">
        <CardTitle>Recent recordings</CardTitle>
        <CardDescription>
          The latest consultation recordings in your workspace.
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
              <TableHead className="pr-4 text-right sm:pr-6">
                Duration
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recordings.map((recording) => (
              <TableRow key={recording.id}>
                <TableCell className="max-w-56 truncate py-4 pl-4 font-medium sm:pl-6">
                  {recording.title}
                </TableCell>
                <TableCell>{recording.consultantName}</TableCell>
                <TableCell>{recording.clientName}</TableCell>
                <TableCell>
                  <time dateTime={recording.date}>
                    {format(new Date(recording.date), "MMM d, yyyy")}
                  </time>
                </TableCell>
                <TableCell className="pr-4 text-right tabular-nums sm:pr-6">
                  {recording.duration} min
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
