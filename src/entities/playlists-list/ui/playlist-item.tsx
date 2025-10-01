import type { FC } from 'react';
import type { IPlaylistItemProps } from '../model';

const PlayListItem: FC<IPlaylistItemProps> = ({ item }) => {
  return <li>{item?.attributes?.title}</li>;
};

export { PlayListItem };
