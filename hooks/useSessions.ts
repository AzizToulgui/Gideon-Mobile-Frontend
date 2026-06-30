import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';

export interface Session {
  id: string;
  title: string | null;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export function useSessionsQuery() {
  return useQuery({
    queryKey: ['sessions'],
    queryFn: () => api.get<Session[]>('/sessions'),
    staleTime: 30_000,
  });
}

export function useSessionQuery(id: string) {
  return useQuery({
    queryKey: ['sessions', id],
    queryFn: () => api.get<Session>(`/sessions/${id}`),
    enabled: !!id,
  });
}

export function useCreateSessionMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { title?: string }) =>
      api.post<Session>('/sessions', data),
    onSuccess: (newSession) => {
      qc.setQueryData<Session[]>(['sessions'], (old = []) => [newSession, ...old]);
    },
  });
}

export function useDeleteSessionMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.delete(`/sessions/${id}`),
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: ['sessions'] });
      const prev = qc.getQueryData<Session[]>(['sessions']);
      qc.setQueryData<Session[]>(['sessions'], (old = []) =>
        old.filter((s) => s.id !== id),
      );
      return { prev };
    },
    onError: (_err, _id, ctx) => {
      if (ctx?.prev) qc.setQueryData(['sessions'], ctx.prev);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ['sessions'] }),
  });
}
