import { type FC, useMemo, useState } from 'react';
import { Each } from '@/shared/ui/Each.tsx';
import type { IPlaylistsListProps } from '@/features/playlists';
import {
  PlayListItem,
  PlaylistItemSkeleton,
  usePlayListDeleteMutation,
} from '@/entities/playlists-list';
import { Button, Pagination, View } from '@/shared/ui';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { client } from '@/shared/api';
import { useMeQuery } from '@/entities/auth';
import { keyFactory } from '@/shared/api/keys-factories/key-factory.ts';

const LOADING_COUNT = 10;

const PlaylistsList: FC<IPlaylistsListProps> = ({ userId, onEditClick }) => {
  const [currentPage, setCurrentPage] = useState<number>(1);

  const { data: userData } = useMeQuery();

  console.log('userData=>', userData);

  const { data: playlists, isLoading } = useQuery({
    queryKey: [keyFactory.playlists.all, { currentPage, userId }],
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

  const { mutate } = usePlayListDeleteMutation();

  const skeletons = useMemo(() => Array.from({ length: LOADING_COUNT }), []);

  const list = (playlists && playlists.data) || [];

  const hasItems = Boolean(list.length > 0);

  const onPageChange = (page: number) => {
    setCurrentPage(page);
  };

  const onPlaylistDelete = (playlistId: string) => {
    mutate(playlistId);
  };

  console.log('data=>', playlists);

  return (
    <>
      <ul className='grid gap-y-2.5'>
        <View.Condition if={isLoading}>
          <Each
            data={skeletons}
            render={(_, index) => <PlaylistItemSkeleton key={`skeleton-${index}`} />}
          />
        </View.Condition>

        <View.Condition if={!isLoading && hasItems}>
          <Each
            data={list}
            render={(item, index) => (
              <div
                key={`${item?.id}-${index}`}
                className='flex gap-2.5'
                onClick={() => onEditClick?.(item.id)}
              >
                <PlayListItem item={item} />

                <Button
                  disabled={userData?.userId !== item.attributes.user.id}
                  onClick={() => onPlaylistDelete(item.id)}
                >
                  🗑️
                </Button>
              </div>
            )}
          />
        </View.Condition>

        <View.Condition if={!isLoading && !hasItems}>
          <li
            className='py-8 text-center text-sm text-muted-foreground'
            role='status'
          >
            No playlists found.
          </li>
        </View.Condition>
      </ul>

      <Pagination
        totalPages={playlists?.meta?.pagesCount || 0}
        currentPage={currentPage}
        onPageChange={onPageChange}
      />
    </>
  );
};

export { PlaylistsList };
