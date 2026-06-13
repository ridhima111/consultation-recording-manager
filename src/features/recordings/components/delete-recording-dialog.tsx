"use client";

import { Loader2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useDeleteRecording } from "@/hooks/use-recordings";

interface DeleteRecordingDialogProps {
  id: string;
  title: string;
}

export function DeleteRecordingDialog({
  id,
  title,
}: DeleteRecordingDialogProps) {
  const router = useRouter();
  const mutation = useDeleteRecording(id);

  const deleteRecording = async () => {
    try {
      await mutation.mutateAsync();
      toast.success("Recording deleted");
      router.push("/recordings");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to delete recording.");
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">
          <Trash2 />
          Delete
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia>
            <Trash2 className="text-destructive" />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete recording?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently deletes &quot;{title}&quot; and its generated insights.
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={mutation.isPending}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={mutation.isPending}
            onClick={() => void deleteRecording()}
          >
            {mutation.isPending && <Loader2 className="animate-spin" />}
            {mutation.isPending ? "Deleting..." : "Delete recording"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
