import { AddPlaylistForm, EditPlaylistForm, PlaylistsList } from '@/features/playlists';
import { useMeQuery } from '@/entities/auth';
import { Navigate } from '@tanstack/react-router';
import { Page } from '@/widgets/page';
import { useState } from 'react';
import { View } from '@/shared/ui';

const MyPlaylistsPage = () => {
  const [playlistId, setPlaylistId] = useState<string | null>(null);

  const { data, isLoading } = useMeQuery();

  const onPlaylistEdit = (id: string) => {
    setPlaylistId(id);
  };

  const onReset = () => {
    setPlaylistId(null);
  };

  if (isLoading) return <span>Loading...</span>;

  if (!data) {
    return (
      <Navigate
        to='/'
        replace
      />
    );
  }

  return (
    <Page>
      <h2>My Playlists</h2>

      <hr />
      <div className='py-5'>
        <AddPlaylistForm />
      </div>
      <hr />

      <PlaylistsList
        userId={data?.userId}
        onEditClick={onPlaylistEdit}
      />

      <View.Condition if={Boolean(playlistId)}>
        <EditPlaylistForm
          playlistId={playlistId}
          onReset={onReset}
        />
      </View.Condition>
    </Page>
  );
};

export { MyPlaylistsPage };
