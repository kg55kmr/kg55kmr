import { createFileRoute } from "@tanstack/react-router";
import { Article } from "~/components/layout";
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
    backRoute: "/educational-work/career-guidance/news",
    gray: true,
  },
});

function RouteComponent() {
  const { post } = Route.useLoaderData();
  const { id } = Route.useParams();

  return (
    <Article>
      <ViewPost
        type="news"
        id={id}
        post={post}
        neighborsByTag="career-guidance"
      />
    </Article>
  );
}
