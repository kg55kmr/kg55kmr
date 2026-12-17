import {
  createFileRoute,
  linkOptions,
  stripSearchParams,
} from "@tanstack/react-router";
import z from "zod";
import { PostsBrowser } from "~/components/posts/browser";
import { cacheHeader } from "~/lib/headers";
import { getPostsList } from "~/server/server-fn";

export const Route = createFileRoute("/(main)/posts/$type/")({
  component: RouteComponent,
  validateSearch: z.object({
    page: z.number().default(1),
    search: z.string().default(""),
    year: z.number().optional(),
    month: z.number().optional(),
  }),
  search: {
    middlewares: [stripSearchParams({ page: 1, search: "" })],
  },
  loader: async ({ params }) => ({
    postsList: await getPostsList({ data: { type: params.type } }),
  }),
  headers: cacheHeader(5),
  staticData: {
    hasParent: true,
  },
});

function RouteComponent() {
  const { type } = Route.useParams();
  const { postsList } = Route.useLoaderData();
  const { page, search: searchText, year, month } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <PostsBrowser
      type={type}
      posts={postsList}
      page={page}
      searchText={searchText}
      year={year}
      month={month}
      postLink={(id) =>
        linkOptions({ to: "/posts/$type/$id", params: { type, id } })
      }
      onSearch={(value) =>
        navigate({
          search: { search: value },
          replace: true,
          resetScroll: false,
        })
      }
      onPageChange={(page) =>
        navigate({
          search: (s) => ({ ...s, page }),
          resetScroll: false,
        })
      }
      onSetFilter={(filter) => navigate({ search: filter, resetScroll: false })}
    />
  );
}
