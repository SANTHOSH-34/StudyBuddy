import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useNotes(courseId: number) {
  return useQuery({
    queryKey: ["notes", courseId],
    queryFn: async () => {
      const url = buildUrl(api.notes.listByCourse.path, { courseId });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch notes");
      return api.notes.listByCourse.responses[200].parse(await res.json());
    },
    enabled: !!courseId,
  });
}

export function useCreateNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ courseId, data }: { courseId: number, data: { title: string; body: string } }) => {
      const url = buildUrl(api.notes.create.path, { courseId });
      const res = await fetch(url, {
        method: api.notes.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create note");
      return api.notes.create.responses[201].parse(await res.json());
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["notes", variables.courseId] });
    },
  });
}

export function useDeleteNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, courseId }: { id: number, courseId: number }) => {
      const url = buildUrl(api.notes.delete.path, { id });
      const res = await fetch(url, { method: api.notes.delete.method });
      if (!res.ok) throw new Error("Failed to delete note");
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["notes", variables.courseId] });
    },
  });
}

export function useSummarizeNote() {
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.notes.summarize.path, { id });
      const res = await fetch(url, { method: api.notes.summarize.method });
      if (!res.ok) throw new Error("Failed to summarize note");
      return api.notes.summarize.responses[200].parse(await res.json());
    },
  });
}
