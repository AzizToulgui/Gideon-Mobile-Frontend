import { useMutation, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { api } from '@/lib/api';
import { useAuthContext, AuthUser } from '@/context/AuthContext';

interface AuthResponse {
  access_token: string;
  user: AuthUser;
}

export function useLoginMutation() {
  const { signIn } = useAuthContext();
  return useMutation({
    mutationFn: (data: { identifier: string; password: string }) =>
      api.post<AuthResponse>('/auth/login', data),
    onSuccess: async ({ access_token, user }) => {
      await signIn(access_token, user);
      router.replace('/(tabs)');
    },
  });
}

export function useRegisterMutation() {
  const { signIn } = useAuthContext();
  return useMutation({
    mutationFn: (data: { username: string; email: string; password: string }) =>
      api.post<AuthResponse>('/auth/register', data),
    onSuccess: async ({ access_token, user }) => {
      await signIn(access_token, user);
      router.replace('/(tabs)');
    },
  });
}

export function useLogoutMutation() {
  const { signOut } = useAuthContext();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      await signOut();
      qc.clear();
    },
    onSuccess: () => router.replace('/(auth)/login'),
  });
}
