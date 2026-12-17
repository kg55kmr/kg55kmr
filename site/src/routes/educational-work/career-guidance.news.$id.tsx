import { createFileRoute } from "@tanstack/react-router";
import { LayoutArticle } from "~/components/layout-article";
import { ViewPost } from "~/components/posts/view";
import { cacheHeader } from "~/lib/headers";
import { getPost } from "~/server/server-fn";

export const Route = createFileRoute(
  "/educational-work/career-guidance/news/$id",
)({
  component: RouteComponent,
  loader: async ({ params }) => ({
    post: await getPost({ data: { id: params.id, type: "news" } }),
  }),
  headers: cacheHeader(5),
  staticData: {
    hasParent: true,
  },
});

function RouteComponent() {
  const { post } = Route.useLoaderData();
  const { id } = Route.useParams();

  return (
    <LayoutArticle>
      <ViewPost type="news" id={id} post={post} neighborsByTag="decide" />
    </LayoutArticle>
  );
}
