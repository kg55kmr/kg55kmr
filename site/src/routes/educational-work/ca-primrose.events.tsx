import { createFileRoute } from "@tanstack/react-router";
import { type Post, Posts } from "~/components/posts";
import { postIdSchema } from "~/lib/validate";

export const Route = createFileRoute("/educational-work/ca-primrose/events")({
  component: RouteComponent,
  validateSearch: postIdSchema,
  staticData: {
    title: "Події",
  },
});

const items = import.meta.glob<Post>("./-primrose/*.tsx", {
  eager: true,
  import: "default",
});

function RouteComponent() {
  return <Posts items={items} postId={Route.useSearch().id} />;
}
