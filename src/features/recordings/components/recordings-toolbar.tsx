import { Plus, Search } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface RecordingsToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export function RecordingsToolbar({
  search,
  onSearchChange,
}: RecordingsToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-md">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search title, consultant, or client..."
          aria-label="Search recordings by title, consultant, or client"
          className="h-9 pl-9"
        />
      </div>
      <Button asChild className="w-full sm:w-auto">
        <Link href="/recordings/new">
          <Plus />
          New recording
        </Link>
      </Button>
    </div>
  );
}
