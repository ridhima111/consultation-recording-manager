import type { UseFormReturn } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { RecordingFormValues } from "@/features/recordings/recording-form.schema";

interface RecordingFormFieldsProps {
  form: UseFormReturn<RecordingFormValues>;
  disabled?: boolean;
}

function FieldError({ message }: { message?: string }) {
  return message ? (
    <p className="text-xs text-destructive" role="alert">
      {message}
    </p>
  ) : null;
}

export function RecordingFormFields({
  form,
  disabled,
}: RecordingFormFieldsProps) {
  const {
    formState: { errors },
    register,
  } = form;

  return (
    <div className="grid gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium" htmlFor="title">
            Recording title
          </label>
          <Input
            id="title"
            placeholder="Quarterly strategy consultation"
            aria-invalid={Boolean(errors.title)}
            disabled={disabled}
            {...register("title")}
          />
          <FieldError message={errors.title?.message} />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="consultantName">
            Consultant
          </label>
          <Input
            id="consultantName"
            placeholder="Consultant name"
            aria-invalid={Boolean(errors.consultantName)}
            disabled={disabled}
            {...register("consultantName")}
          />
          <FieldError message={errors.consultantName?.message} />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="clientName">
            Client
          </label>
          <Input
            id="clientName"
            placeholder="Client name"
            aria-invalid={Boolean(errors.clientName)}
            disabled={disabled}
            {...register("clientName")}
          />
          <FieldError message={errors.clientName?.message} />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="date">
            Consultation date
          </label>
          <Input
            id="date"
            type="datetime-local"
            aria-invalid={Boolean(errors.date)}
            disabled={disabled}
            {...register("date")}
          />
          <FieldError message={errors.date?.message} />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="duration">
            Duration (minutes)
          </label>
          <Input
            id="duration"
            type="number"
            min={1}
            max={1440}
            step={1}
            placeholder="60"
            aria-invalid={Boolean(errors.duration)}
            disabled={disabled}
            {...register("duration", { valueAsNumber: true })}
          />
          <FieldError message={errors.duration?.message} />
        </div>

        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium" htmlFor="audioUrl">
            Audio URL <span className="text-muted-foreground">(optional)</span>
          </label>
          <Input
            id="audioUrl"
            type="url"
            placeholder="https://example.com/recording.mp3"
            aria-invalid={Boolean(errors.audioUrl)}
            disabled={disabled}
            {...register("audioUrl")}
          />
          <FieldError message={errors.audioUrl?.message} />
        </div>

        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium" htmlFor="notes">
            Consultation notes
          </label>
          <Textarea
            id="notes"
            className="min-h-56 resize-y"
            placeholder="Capture the discussion, decisions, and next steps..."
            aria-invalid={Boolean(errors.notes)}
            disabled={disabled}
            {...register("notes")}
          />
          <FieldError message={errors.notes?.message} />
        </div>
      </div>
    </div>
  );
}
