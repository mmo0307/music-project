export const keyFactory = {
  playlists: {
    all: ['playlists'],
    lists: () => [...keyFactory.playlists.all, 'lists'],
  },
};
