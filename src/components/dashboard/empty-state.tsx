import { AudioLines } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function EmptyState() {
  return (
    <Card className="border-dashed py-12 text-center shadow-sm">
      <CardHeader className="items-center">
        <div
          className="mb-3 flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground"
          aria-hidden="true"
        >
          <AudioLines className="size-6" />
        </div>
        <CardTitle>No recordings yet</CardTitle>
        <CardDescription className="max-w-md">
          Consultation recordings and their AI-generated insights will appear
          here once they are added.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground">
          Recording creation will be available in a later phase.
        </p>
      </CardContent>
    </Card>
  );
}
