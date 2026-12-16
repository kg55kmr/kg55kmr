import type { Post, PostType } from "posts";
import type { ReactNode } from "react";
import { LayoutArticle } from "~/components/layout-article";
import { formatPostDate, getPostThumbnailUrl } from "~/lib/posts";
import { PostMarkdown } from "./markdown";
import { PostInfo } from "./post-info";

export function ViewPost(props: { type: PostType; id: string; post: Post }) {
  const { post } = props;
  return (
    <LayoutArticle>
      <PostInfo title={post.title} date={formatPostDate(post.date)} />
      {!post.noThumbnail && (
        <Thumbnail src={getPostThumbnailUrl(props.type, props.id)} />
      )}
      <PostMarkdown content={post.content} type={props.type} id={props.id} />
      {/* <hr className="my-5 text-slate-300" />
      <div className="flex justify-between">
        <Link to="." resetScroll={false}>
          <NavigationButton>Попередня новина</NavigationButton>
        </Link>
        <NavigationButton>
          <Link to="." resetScroll={false}>
            Наступна новина
          </Link>
        </NavigationButton>
      </div> */}
    </LayoutArticle>
  );
}

function NavigationButton(props: { children: ReactNode }) {
  return (
    <button
      type="button"
      className="cursor-pointer rounded-2xl border border-gray-300 p-3"
    >
      {props.children}
    </button>
  );
}

function Thumbnail(props: { src: string }) {
  return (
    <img
      src={props.src}
      className="mx-auto mb-10 max-h-80 rounded-md border object-contain drop-shadow-lg drop-shadow-black/50 sm:h-80"
    />
  );
}
