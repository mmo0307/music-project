import { useQuery } from '@tanstack/react-query';
import { client } from '@/shared/api';

const useMeQuery = () => {
  return useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const response = await client.GET('/auth/me');

      return response.data;
    },
    retry: false,
  });
};

export { useMeQuery };
