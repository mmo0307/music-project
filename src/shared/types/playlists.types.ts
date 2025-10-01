export type Playlist = {
  id: string;
  type: string;
  attributes: {
    title: string;
    description: string;
    addedAt: string;
    updatedAt: string;
    order: number;
    user: {
      id: string;
      name: string;
    };
    images: {
      main: {
        type: 'original';
        width: number;
        height: number;
        fileSize: number;
        url: string;
      }[];
    };
    tags: {
      id: string;
      name: string;
    }[];
    likesCount: number;
    dislikesCount: number;
    currentUserReaction: number;
  };
};
