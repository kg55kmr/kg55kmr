export type MetaPostContent = {
  items: MetaPost[];
  pinItems: MetaPost[];
};

export type MetaPost = {
  id: string;
  title: string;
  pin?: boolean;
  date: { year: number; month: number; day: number };
  tags?: string[];
  noThumbnail?: boolean;
};

export type CachePost = Omit<MetaPost, "id"> & {
  content: string;
  mtimeMs: number;
};

export type Neighbors = { newer?: string; older?: string };

export type Post = CachePost &
  Neighbors & {
    neighborsByTag?: Record<string, Neighbors>;
    pinNeighbors?: Neighbors;
  };

export type AlbumPost = Omit<
  MetaPost,
  "id" | "pin" | "noThumbnail" | "tags"
> & {
  postIds: string[];
};

export type PostsList = Record<string, MetaPostContent>;
export type FullPosts = Record<string, Record<string, Post>>;
export type AlbumPosts = Record<string, AlbumPost>;

export type Posts = {
  posts: FullPosts;
  postsList: PostsList;
  latestPosts: PostsList;
  album: AlbumPosts;
  isUpToDate: boolean;
};
