import { type FC, useMemo } from 'react';
import { Each } from '@/shared/ui/Each.tsx';
import type { IPlaylistsListProps } from '@/features/playlists';
import { PlayListItem, PlaylistItemSkeleton } from '@/entities/playlists-list';
import { View } from '@/shared/ui';

const LOADING_COUNT = 10;

const PlaylistsList: FC<IPlaylistsListProps> = ({ list = [], isLoading = false }) => {
  const skeletons = useMemo(() => Array.from({ length: LOADING_COUNT }), []);

  const hasItems = Boolean(list && list.length > 0);

  return (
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
            <PlayListItem
              key={`${item?.id}-${index}`}
              item={item}
            />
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
  );
};

export { PlaylistsList };
