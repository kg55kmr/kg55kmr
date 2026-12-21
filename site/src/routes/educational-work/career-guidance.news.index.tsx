import { createFileRoute, linkOptions } from "@tanstack/react-router";
import { useState } from "react";
import { PostsBrowser } from "~/components/posts/browser";
import { getPostsListByTag } from "~/server/server-fn";

export const Route = createFileRoute("/educational-work/career-guidance/news/")(
  {
    component: RouteComponent,
    loader: async () => ({
      items: await getPostsListByTag({
        data: { type: "news", tag: "career-guidance" },
      }),
    }),
    staticData: { gray: true },
  },
);

function RouteComponent() {
  const [page, setPage] = useState(1);
  const { items } = Route.useLoaderData();

  return (
    <PostsBrowser
      type="news"
      posts={{ items, pinItems: [] }}
      page={page}
      onPageChange={setPage}
      postLink={(id) =>
        linkOptions({
          to: "/educational-work/career-guidance/news/$id",
          params: { id },
        })
      }
    />
  );
}
