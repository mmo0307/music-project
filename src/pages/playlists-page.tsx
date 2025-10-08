import { PlaylistsList } from '@/features/playlists';
import { Page } from '@/widgets/page';

const PlaylistsPage = () => {
  return (
    <Page>
      <h2>Playlists</h2>

      <PlaylistsList />
    </Page>
  );
};

export { PlaylistsPage };
