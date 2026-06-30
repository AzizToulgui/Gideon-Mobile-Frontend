import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

export function useUserQuery() {
  return useQuery({
    queryKey: ['user', 'me'],
    queryFn: () => api.get<UserProfile>('/users/me'),
    staleTime: 60_000,
  });
}

export function useUpdateUserMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { username?: string; email?: string }) =>
      api.patch<UserProfile>('/users/me', data),
    onSuccess: (updated) => {
      qc.setQueryData(['user', 'me'], updated);
    },
  });
}
