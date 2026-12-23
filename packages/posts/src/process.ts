import type {
  AlbumPost,
  AlbumPosts,
  FullPosts,
  MetaPost,
  Neighbors,
  Post,
  Posts,
  PostsList,
} from "./types";
import path from "path";
import { fdir } from "fdir";
import { Cache } from "./cache";

type ProcessedPost = {
  full: Post;
  meta: MetaPost;
  albumPost?: AlbumPost;

  type: string;
  id: string;
};

export async function processPosts(root: string): Promise<Posts> {
  const cache = new Cache(root);

  const dirs = await new fdir()
    .withRelativePaths()
    .glob("**/index.md")
    .crawl(root)
    .withPromise();

  const posts = await Promise.all(
    dirs.map(async (item) => {
      const {
        post: full,
        type,
        id,
        filePath,
      } = await cache.get(path.dirname(item));
      const { title, date, content, pin, noThumbnail } = full;

      const errors = checkHtmlTags(content);
      if (errors.length > 0)
        throw new Error(
          `${filePath}: unknown html tags: ${JSON.stringify(errors)}`,
        );

      const meta: MetaPost = { id, title, date, pin, noThumbnail };

      let albumPost: AlbumPost | undefined;

      if (type === "news") {
        const postIds = findPostsWithImageKitRef(type, id, content);
        if (postIds.length > 0) albumPost = { title, date, postIds };
      }

      return {
        full,
        meta,
        albumPost,
        type,
        id,
      } satisfies ProcessedPost;
    }),
  );

  posts.sort((a, b) =>
    `${b.type}${b.id}`.localeCompare(a.type + a.id, undefined, {
      numeric: true,
    }),
  );

  const fullPosts: FullPosts = {};
  const postsList: PostsList = {};
  const album: AlbumPosts = {};
  const tags = new Map<string, Array<{ type: string; id: string }>>();

  for (let i = 0; i < posts.length; i++) {
    const { full, meta, albumPost, type, id } = posts[i];
    const newer =
      i > 0 && posts[i - 1].type === type ? posts[i - 1].id : undefined;

    const older =
      i < posts.length - 1 && posts[i + 1].type === type
        ? posts[i + 1].id
        : undefined;

    full.tags?.forEach((tag) => {
      const items = tags.get(tag) ?? [];
      items.push({ type, id });
      tags.set(tag, items);
    });

    fullPosts[type] ??= {};
    fullPosts[type][id] = { ...full, newer, older };

    postsList[type] ??= { items: [], pinItems: [] };

    const targetPostsList = meta.pin
      ? postsList[type].pinItems
      : postsList[type].items;

    targetPostsList.push({ ...meta, tags: full.tags });

    if (albumPost) album[id] = albumPost;
  }

  tags.forEach((posts, tag) => {
    posts.forEach(({ type, id }, i) => {
      const post = fullPosts[type][id];
      post.neighborsByTag ??= {};

      const neighbors: Neighbors = { newer: undefined, older: undefined };

      if (i > 0) neighbors.newer = posts[i - 1].id;
      if (i < posts.length - 1) neighbors.older = posts[i + 1].id;

      post.neighborsByTag[tag] = neighbors;
    });
  });

  const latestPosts: PostsList = {};

  for (const [type, group] of Object.entries(postsList)) {
    latestPosts[type] = {
      items: group.items.slice(0, 5),
      pinItems: group.pinItems,
    };

    const pinItems = group.pinItems;
    for (let i = 0; i < pinItems.length; i++) {
      const neighbors: Neighbors = { newer: undefined, older: undefined };

      if (i > 0) neighbors.newer = pinItems[i - 1].id;
      if (i < pinItems.length - 1) neighbors.older = pinItems[i + 1].id;

      fullPosts[type][pinItems[i].id].pinNeighbors = neighbors;
    }
  }

  return {
    posts: fullPosts,
    postsList,
    latestPosts,
    album,
    isUpToDate: cache.isUpToDate,
  };
}

const reCarousel = /<Carousel( id="(.*)")* \/>/g;

function findPostsWithImageKitRef(kind: string, id: string, content: string) {
  const carousels = [];
  let m;

  id = `${kind}/${id}`;

  while ((m = reCarousel.exec(content)) !== null) {
    switch (true) {
      case m[2] === undefined:
        carousels.push(id);
        break;

      case m[2].startsWith("*"):
        carousels.push(`${id}-${m[2].slice(1)}`);
        break;

      default:
        carousels.push(m[2]);
    }
  }

  return carousels;
}

const allowedHtmlTags = new Set([
  "Carousel",
  "Gallery",
  "Group",
  "YouTube",
  "FBVideo",
  "Pdf",
  "Embed",
  "Quote",
  "img",
  "pre",
  "br",
]);

const reTag = /<\/?([^>\s]*)/g;

function checkHtmlTags(content: string) {
  const errors: string[] = [];
  let m;

  while ((m = reTag.exec(content)) !== null) {
    if (m.index === reTag.lastIndex) {
      reTag.lastIndex++;
    }

    if (!allowedHtmlTags.has(m[1])) errors.push(m[1]);
  }

  return errors;
}
