"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { apiClient } from "@/lib/api-client";
import type { AudioUploadResponse, RecordingResponse } from "@/types/api";
import type { RecordingFormValues } from "@/features/recordings/recording-form.schema";

export const recordingQueryKeys = {
  all: ["recordings"] as const,
  list: (search: string) => ["recordings", "list", search] as const,
  detail: (id: string) => ["recordings", "detail", id] as const,
};

export function useRecordings(search = "") {
  return useQuery({
    queryKey: recordingQueryKeys.list(search),
    queryFn: () =>
      apiClient<RecordingResponse[]>(
        `/api/recordings${search ? `?search=${encodeURIComponent(search)}` : ""}`,
      ),
  });
}

export function useRecording(id: string) {
  return useQuery({
    queryKey: recordingQueryKeys.detail(id),
    queryFn: () => apiClient<RecordingResponse>(`/api/recordings/${id}`),
    enabled: Boolean(id),
  });
}

export function useCreateRecording() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: RecordingFormValues) =>
      apiClient<RecordingResponse>("/api/recordings", {
        method: "POST",
        body: JSON.stringify(values),
      }),
    onSuccess: (recording) => {
      queryClient.setQueryData(recordingQueryKeys.detail(recording.id), recording);
      void queryClient.invalidateQueries({ queryKey: recordingQueryKeys.all });
    },
  });
}

export function useUpdateRecording(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: RecordingFormValues) =>
      apiClient<RecordingResponse>(`/api/recordings/${id}`, {
        method: "PATCH",
        body: JSON.stringify(values),
      }),
    onMutate: async (values) => {
      await queryClient.cancelQueries({ queryKey: recordingQueryKeys.detail(id) });
      const previous = queryClient.getQueryData<RecordingResponse>(
        recordingQueryKeys.detail(id),
      );

      if (previous) {
        queryClient.setQueryData<RecordingResponse>(
          recordingQueryKeys.detail(id),
          {
            ...previous,
            ...values,
            date: new Date(values.date).toISOString(),
            audioUrl: values.audioUrl || null,
          },
        );
      }

      return { previous };
    },
    onError: (_error, _values, context) => {
      if (context?.previous) {
        queryClient.setQueryData(
          recordingQueryKeys.detail(id),
          context.previous,
        );
      }
    },
    onSuccess: (recording) => {
      queryClient.setQueryData(recordingQueryKeys.detail(id), recording);
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: recordingQueryKeys.all });
    },
  });
}

export function useDeleteRecording(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () =>
      apiClient<RecordingResponse>(`/api/recordings/${id}`, {
        method: "DELETE",
      }),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: recordingQueryKeys.detail(id) });
      void queryClient.invalidateQueries({ queryKey: recordingQueryKeys.all });
    },
  });
}

export function useAudioUpload() {
  return useMutation({
    mutationFn: (file: File) => {
      const formData = new FormData();
      formData.set("file", file);

      return apiClient<AudioUploadResponse>("/api/uploads", {
        method: "POST",
        body: formData,
      });
    },
  });
}
