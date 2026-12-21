import { createFileRoute } from "@tanstack/react-router";
import { Article } from "~/components/layout";
import { ViewPost } from "~/components/posts/view";
import { cacheHeader } from "~/lib/headers";
import { getPost } from "~/server/server-fn";

export const Route = createFileRoute("/(main)/posts/$type/$id")({
  component: RouteComponent,
  loader: async ({ params }) => ({ post: await getPost({ data: params }) }),
  headers: cacheHeader(5),
  staticData: {
    backRoute: "/posts/$type",
    gray: true,
  },
});

function RouteComponent() {
  const { post } = Route.useLoaderData();
  const { type, id } = Route.useParams();

  return (
    <Article>
      <ViewPost type={type} id={id} post={post} />
    </Article>
  );
}
