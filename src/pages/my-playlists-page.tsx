import { AddPlaylistForm, PlaylistsList } from '@/features/playlists';
import { useMeQuery } from '@/entities/auth';
import { Navigate } from '@tanstack/react-router';
import { Page } from '@/widgets/page';

const MyPlaylistsPage = () => {
  const { data, isLoading } = useMeQuery();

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
      <AddPlaylistForm />
      <hr />

      <PlaylistsList userId={data?.userId} />
    </Page>
  );
};

export { MyPlaylistsPage };
