import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { client } from '@/shared/api';
import { PlaylistsList } from '@/features/playlists';
import type { Playlist } from '@/shared/types';
import { Page } from '@/widgets/page';
import { Pagination } from '@/shared/ui';
import { useState } from 'react';

const PlaylistsPage = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);

  const { data: playlists, isLoading } = useQuery({
    queryKey: ['playlists', { currentPage }],
    queryFn: async ({ signal }) => {
      const response = await client.GET('/playlists', {
        signal,
        params: {
          query: {
            pageNumber: currentPage,
          },
        },
      });

      return response.data;
    },
    placeholderData: keepPreviousData,
  });

  const onPageChange = (page: number) => {
    setCurrentPage(page);
  };

  console.log('data=>', playlists);
  console.log('isLoading=>', isLoading);

  return (
    <Page>
      <h2>Playlists</h2>

      <PlaylistsList
        isLoading={isLoading}
        list={(playlists?.data as Playlist[]) || []}
      />

      <Pagination
        totalPages={playlists?.meta?.pagesCount || 0}
        currentPage={currentPage}
        onPageChange={onPageChange}
      />
    </Page>
  );
};

export { PlaylistsPage };
