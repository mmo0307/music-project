import { useMutation, useQueryClient } from '@tanstack/react-query';
import { client } from '@/shared/api';

const useLoginMutation = () => {
  const callbackUrl = 'http://localhost:5173/oauth-callback';

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ code }: { code: string }) => {
      const response = await client.POST('/auth/login', {
        body: {
          code: code,
          redirectUri: callbackUrl,
          accessTokenTTL: '3m',
          rememberMe: true,
        },
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      return response.data;
    },
    onSuccess: (data) => {
      localStorage.setItem('music-refresh-token', data.refreshToken);
      localStorage.setItem('music-access-token', data.accessToken);
      queryClient.invalidateQueries({ queryKey: ['auth', 'me'] });
    },
  });
};

export { useLoginMutation };
