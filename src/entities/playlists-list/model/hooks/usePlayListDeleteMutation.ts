import { useMutation, useQueryClient } from '@tanstack/react-query';
import { client } from '@/shared/api';
import type { SchemaGetPlaylistsOutput } from '@/shared/api/schema.ts';
import { keyFactory } from '@/shared/api/keys-factories/key-factory.ts';

const usePlayListDeleteMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (playlistId: string) => {
      const reponse = await client.DELETE('/playlists/{playlistId}', {
        params: {
          path: {
            playlistId: playlistId,
          },
        },
      });

      return reponse.data;
    },
    onSuccess: (_data, playlistId) => {
      queryClient.setQueriesData(
        { queryKey: [keyFactory.playlists.all] },
        (oldData: SchemaGetPlaylistsOutput) => {
          return {
            ...oldData,
            data: oldData.data.filter((playlist) => playlist.id !== playlistId),
          };
        }
      );
    },
  });
};

export { usePlayListDeleteMutation };
