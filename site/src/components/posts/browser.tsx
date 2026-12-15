import type { MetaPost, MetaPostContent, PostType } from "posts";
import { Accordion } from "@base-ui/react/accordion";
import { type LinkOptions, Link } from "@tanstack/react-router";
import { cn } from "cn";
import { ChevronUp, Search } from "lucide-react";
import { type ReactElement, useRef, useState } from "react";
import { useStickyOffset } from "~/hooks/use-sticky";
import { monthsNominative } from "~/lib/months";
import { pagination } from "~/lib/pagination";
import { formatPostDate, getPostThumbnailUrl } from "~/lib/posts";
import { asset } from "~/lib/utils";
import { Highlight } from "../highlight";
import { NoResults } from "../no-results";
import { Pagination } from "../pagination";

export type PostsBrowserProps = {
  type: PostType;
  posts: MetaPostContent;

  page: number;
  searchText?: string;
  year?: number;
  month?: number;

  viewPostLink: (postId: string) => LinkOptions;

  onPageChange: (page: number) => void;
  onSearch?: (value: string) => void;
  onSetFilter?: (filter: Pick<ArchiveProps, "year" | "month">) => void;
};

export function PostsBrowser(props: PostsBrowserProps) {
  const itemsPerPage = 5;

  const searchText = props.searchText ?? "";

  const mergedPosts = [...props.posts.pinItems, ...props.posts.items];
  const filteredPosts = filterPosts({
    posts: mergedPosts,
    date: { year: props.year, month: props.month },
    searchText,
  });

  const { items, itemsPlaceholder } = pagination({
    items: filteredPosts,
    itemsPerPage,
    page: props.page - 1,
  });

  const el = useRef<HTMLInputElement>(null);
  const offset = useStickyOffset();
  const highlightItems = highlight(items, searchText);

  const { onSearch, onSetFilter } = props;

  return (
    <div className="font-cambria">
      {onSearch && (
        <label className="relative">
          <Search className="absolute top-1/2 left-2 size-5 -translate-y-1/2 text-gray-500" />
          <input
            ref={el}
            type="search"
            placeholder="Пошук"
            value={props.searchText}
            onChange={(e) => onSearch(e.target.value)}
            style={{ scrollMarginTop: `calc(${offset}px + 1rem)` }}
            className="input mb-5 pl-9 text-lg"
          />
        </label>
      )}

      <div className="grid gap-5 sm:grid-cols-[1fr_auto]">
        <div className="relative flex flex-col gap-5">
          {highlightItems.length === 0 && <NoResults />}
          {highlightItems.map((post) => (
            <PostItem
              key={post.id}
              type={props.type}
              post={post}
              viewPostLink={props.viewPostLink}
            />
          ))}
          {itemsPlaceholder.map((_, i) => (
            <div key={i} />
          ))}
          {highlightItems.length > 0 && (
            <Pagination
              currentPage={props.page}
              itemsPerPage={itemsPerPage}
              onPageChange={(page) => props.onPageChange(page)}
              totalItems={filteredPosts.length}
              desktopSticky
            />
          )}
        </div>
        <div>
          {onSetFilter && (
            <Archive
              posts={mergedPosts}
              year={props.year}
              month={props.month}
              setFilter={(filter) => onSetFilter(filter)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

type PostHighlight = Omit<MetaPost, "title"> & { title: ReactElement };

type PostItemProps = {
  post: PostHighlight;
  type: PostType;
} & Pick<PostsBrowserProps, "viewPostLink">;

function PostItem(props: PostItemProps) {
  const { post, type, viewPostLink } = props;
  return (
    <Link
      {...viewPostLink(post.id)}

      resetScroll={false}
      className="block"
    >
      <div
        className={cn(
          "relative flex flex-col gap-3 rounded-lg border border-gray-300 bg-white p-2 drop-shadow-[7px_7px_7px] drop-shadow-black/10 md:flex-row " +
            "transition-all hover:-translate-y-0.5 hover:border-gray-700",
          post.pin && "border-2 border-red-500 bg-red-50",
        )}
      >
        {post.pin && (
          <img
            src={asset("icons/pin.png")}
            className="absolute right-0 size-8 translate-x-6 -translate-y-8"
          />
        )}

        <div className="mx-auto w-50 shrink-0 rounded-lg border border-gray-300 md:mx-0">
          <Thumbnail
            src={getPostThumbnailUrl(type, post.id)}
            placeholder={post.noThumbnail}
          />
        </div>
        <div className="relative flex flex-col gap-1">
          <div className="md:text-2xl">{post.title}</div>
          <div>
            <div className="inline-block rounded-2xl bg-yellow-100 px-2 py-1 text-red-950">
              {formatPostDate(post.date)}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

function Thumbnail(props: { src: string; placeholder?: boolean }) {
  if (props.placeholder) return <div className="aspect-4/3 w-full" />;
  return (
    <img
      src={props.src}
      className="block aspect-4/3 w-full rounded-lg object-cover"
    />
  );
}

function highlight(posts: MetaPost[], searchText: string) {
  return posts.map((p) => ({
    ...p,
    title: <Highlight highlight={searchText} text={p.title} />,
  }));
}

type ArchiveType = Record<
  string,
  Record<string, { count: number; monthName: string }>
>;

type ArchiveProps = {
  posts: MetaPost[];
  year?: number;
  month?: number;
  setFilter: (value: Pick<ArchiveProps, "month" | "year">) => void;
};

function Archive(props: ArchiveProps) {
  const [startYear] = useState(props.year);
  const items = props.posts.reduce((acc: ArchiveType, post) => {
    const { year, month } = post.date;
    const monthName = monthsNominative[month - 1];

    if (!(year in acc)) acc[year] = {};

    if (month in acc[year]) acc[year][month].count++;
    else acc[year][month] = { monthName, count: 1 };

    return acc;
  }, {});
  const itemsKey = Object.keys(items).map(Number).toReversed();

  return (
    <div className="font-cambria mx-auto w-fit rounded-md border border-gray-300 bg-gray-50 text-xl drop-shadow-[7px_7px_7px] drop-shadow-black/10">
      <h1 className="mb-4 rounded-t-md border-b border-gray-300 bg-gray-100 py-1 text-center text-2xl">
        Архів
      </h1>
      <Accordion.Root
        multiple={false}
        defaultValue={[startYear]}
        className="flex w-50 flex-col"
      >
        {itemsKey.map((year) => (
          <Accordion.Item key={year} value={year} className="group/item">
            <Accordion.Header>
              <Accordion.Trigger
                className={
                  "group relative flex w-full cursor-pointer justify-between gap-1 border-y border-transparent bg-gray-50 p-2 text-left " +
                  "group-last/item:rounded-b-md hover:border-gray-300 hover:bg-gray-100 data-panel-open:border-blue-500 data-panel-open:bg-blue-100"
                }
              >
                <div className="absolute left-1/2 -translate-x-1/2">{year}</div>
                <ChevronUp className="ml-auto transition-transform duration-300 not-group-data-panel-open:rotate-180" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel
              className={
                "h-(--accordion-panel-height) overflow-hidden border-t border-gray-300 transition-[height] " +
                "group-not-last/item:border-b data-ending-style:h-0 data-starting-style:h-0"
              }
            >
              {Object.keys(items[year])
                .map(Number)
                .toSorted((a, b) => b - a)
                .map((month) => {
                  const { monthName, count } = items[year][month];
                  return (
                    <button
                      key={month}
                      onClick={() => {
                        if (year === props.year && month === props.month)
                          props.setFilter({});
                        else props.setFilter({ year, month });
                      }}
                      className={cn(
                        "flex w-full gap-8 border-transparent px-2 not-first-of-type:border-t not-last-of-type:border-b hover:cursor-pointer hover:bg-slate-200",
                        props.year === year &&
                          props.month === month &&
                          "border-blue-500 bg-sky-100",
                      )}
                    >
                      <div className="text-left">{monthName}</div>
                      <div className="ml-auto">{count}</div>
                    </button>
                  );
                })}
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
}

function filterPosts(args: {
  posts: MetaPost[];
  date: { year?: number; month?: number };
  searchText: string;
}) {
  const { posts, date, searchText } = args;
  const safe = RegExp.escape(searchText);
  const match = new RegExp(safe, "i");
  if (searchText.length > 0) {
    return posts.filter((v) => match.test(v.title));
  }

  if (date.year && date.month) {
    const result = posts.filter((post) => {
      return post.date.year === date.year && post.date.month === date.month;
    });
    if (result.length === 0) return posts;
    return result;
  }

  return posts;
}
