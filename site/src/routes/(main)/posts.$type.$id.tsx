import { createFileRoute } from "@tanstack/react-router";
import { ViewPost } from "~/components/posts/view";
import { cacheHeader } from "~/lib/headers";
import { getPost } from "~/server/server-fn";

export const Route = createFileRoute("/(main)/posts/$type/$id")({
  component: RouteComponent,
  loader: async ({ params }) => ({ post: await getPost({ data: params }) }),
  headers: cacheHeader(5),
  staticData: {
    hasParent: true,
  },
});

function RouteComponent() {
  const { post } = Route.useLoaderData();
  const { type, id } = Route.useParams();

  return <ViewPost type={type} id={id} post={post} />;
}
