type ImagesMain = {
  type: 'original' | 'thumbnail' | 'medium';
  width: number;
  height: number;
  fileSize: number;
  url: string;
};

export type Playlist = {
  id: string;
  type: string;
  attributes: {
    title: string;
    description: string | null;
    addedAt: string;
    updatedAt: string;
    order: number;
    user: {
      id: string;
      name: string;
    };
    images: {
      main?: ImagesMain[] | null;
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
