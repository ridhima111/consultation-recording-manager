"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";

import { RecordingFormFields } from "@/features/recordings/components/recording-form-fields";
import {
  recordingFormSchema,
  type RecordingFormValues,
} from "@/features/recordings/recording-form.schema";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface RecordingFormProps {
  defaultValues?: RecordingFormValues;
  onSubmit: (values: RecordingFormValues) => Promise<void>;
  isSubmitting: boolean;
  submitLabel: string;
  description: string;
  cancelHref: string;
}

const initialValues: RecordingFormValues = {
  title: "",
  consultantName: "",
  clientName: "",
  date: "",
  duration: 60,
  notes: "",
  audioUrl: "",
};

export function RecordingForm({
  defaultValues = initialValues,
  onSubmit,
  isSubmitting,
  submitLabel,
  description,
  cancelHref,
}: RecordingFormProps) {
  const form = useForm<RecordingFormValues>({
    resolver: zodResolver(recordingFormSchema),
    defaultValues,
  });

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <Card className="shadow-sm">
        <CardHeader className="border-b">
          <CardTitle>Recording information</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <RecordingFormFields form={form} disabled={isSubmitting} />
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button asChild type="button" variant="outline">
            <Link href={cancelHref}>Cancel</Link>
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="animate-spin" />}
            {isSubmitting ? "Saving..." : submitLabel}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
