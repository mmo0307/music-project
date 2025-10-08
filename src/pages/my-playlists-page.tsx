import { PlaylistsList } from '@/features/playlists';
import { useMeQuery } from '@/entities/auth';
import { Navigate } from '@tanstack/react-router';
import { Page } from '@/widgets/page';
import type { Playlist } from '@/shared/types';
import { Pagination } from '@/shared/ui';
import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { client } from '@/shared/api';

const MyPlaylistsPage = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);

  const { data, isLoading } = useMeQuery();

  const { data: playlists, isLoading: isLoadingPlaylists } = useQuery({
    queryKey: ['playlists', { currentPage, userId: data?.userId || '' }],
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
    enabled: !isLoading && Boolean(data),
  });

  if (isLoading) return <span>Loading...</span>;

  if (!data) {
    return (
      <Navigate
        to='/'
        replace
      />
    );
  }

  const onPageChange = (page: number) => {
    setCurrentPage(page);
  };

  console.log('data=>', playlists);
  console.log('isLoading=>', isLoadingPlaylists);

  return (
    <Page>
      <h2>My Playlists</h2>

      <PlaylistsList
        isLoading={isLoadingPlaylists}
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

export { MyPlaylistsPage };
