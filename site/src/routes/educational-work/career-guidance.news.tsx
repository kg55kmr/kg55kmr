import { createFileRoute, linkOptions } from "@tanstack/react-router";
import { useState } from "react";
import z from "zod";
import { PostsBrowser } from "~/components/posts/browser";
import { ViewPost } from "~/components/view-post";
import { getPost, getPostsListByTag } from "~/server/server-fn";

export const Route = createFileRoute("/educational-work/career-guidance/news")({
  component: RouteComponent,
  validateSearch: z.object({ id: z.string().optional() }),
  loaderDeps: ({ search }) => ({ id: search.id }),
  loader: async ({ deps }) => {
    if (deps.id)
      return {
        post: await getPost({ data: { id: deps.id, type: "news" } }),
        id: deps.id,
      };

    return {
      items: await getPostsListByTag({
        data: { type: "news", tag: "career-guidance" },
      }),
    };
  },
  staticData: {
    title: "Новини",
    dev: true,
  },
});

function RouteComponent() {
  const [page, setPage] = useState(1);
  const { items, post, id } = Route.useLoaderData();

  if (post) return <ViewPost type="news" id={id} post={post} />;

  return (
    <PostsBrowser
      type="news"
      posts={{ items, pinItems: [] }}
      page={page}
      onPageChange={setPage}
      viewPostLink={(id) => linkOptions({ to: ".", search: { id } })}
    />
  );
}
