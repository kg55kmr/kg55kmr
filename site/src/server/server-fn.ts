import type {
  AlbumPost,
  AlbumPosts,
  MetaPost,
  MetaPostContent,
  Post,
  PostsList,
} from "posts";
import { createServerFn } from "@tanstack/react-start";
import z from "zod";
import { setCacheHeader } from "./headers";
import { getImageKitImages, getPostImageKitImages } from "./imagekit";
import * as redis from "./redis";
import { getSheetContent } from "./sheets";
import { requestPlaylist } from "./youtube";

export const getPostsList = createServerFn()
  .validator(z.object({ type: z.string() }))
  .handler(async ({ data }) => {
    const result = await redis.get<MetaPostContent>({
      key: "posts-list",
      path: `$.${data.type}`,
    });
    setCacheHeader(5);
    return result[0];
  });

export const getPostsListByTag = createServerFn()
  .validator(z.object({ type: z.string(), tag: z.string() }))
  .handler(async ({ data }) => {
    const result = await redis.get<MetaPost>({
      key: "posts-list",
      path: `$.${data.type}.items[?(@.tags[*]=="${data.tag}")]`,
    });
    setCacheHeader(5);
    return result;
  });

export const getLatestPosts = createServerFn().handler(async () => {
  const result = await redis.get<PostsList>({ key: "latest-posts" });
  setCacheHeader(5);
  return result[0];
});

export const getAlbum = createServerFn().handler(async () => {
  const result = await redis.get<AlbumPosts>({ key: "album" });
  setCacheHeader(5);
  return result[0];
});

export const getAlbumPost = createServerFn()
  .validator(z.object({ id: z.string() }))
  .handler(async ({ data }) => {
    const result = await redis.get<AlbumPost>({
      key: "album",
      path: `$["${data.id}"]`,
    });
    setCacheHeader(5);
    return result[0];
  });

export const getPost = createServerFn()
  .validator(z.object({ type: z.string(), id: z.string() }))
  .handler(async ({ data }) => {
    const result = await redis.get<Post>({
      key: "posts",
      path: `$.${data.type}["${data.id}"]`,
    });
    setCacheHeader(5);
    return result[0];
  });

export const getImages = createServerFn()
  .validator(z.string())
  .handler(({ data }) => getImageKitImages(data));

export const getPostImages = createServerFn()
  .validator(z.union([z.string(), z.string().array()]))
  .handler(async ({ data }) => {
    if (Array.isArray(data)) {
      const result = await Promise.all(
        data.map((id) => getPostImageKitImages(id)),
      );
      return result.flatMap((v) => v);
    }
    return getPostImageKitImages(data);
  });

export const getYouTubePlayList = createServerFn()
  .validator(
    z.object({
      id: z.string(),
      limit: z.number().optional(),
    }),
  )
  .handler(({ data }) => requestPlaylist(data.id, data.limit));

export const getGoogleSheet = createServerFn()
  .validator(z.object({ id: z.string() }))
  .handler(({ data }) => getSheetContent(data));
