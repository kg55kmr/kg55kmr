import type { Post, PostType } from "posts";
import type { ReactElement, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "cn";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { formatPostDate, getPostThumbnailUrl } from "~/lib/posts";
import { PostMarkdown } from "./markdown";
import { PostInfo } from "./post-info";

type ViewPostProps = {
  type: PostType;
  id: string;
  post: Post;
  neighborsByTag?: string;
};

export function ViewPost(props: ViewPostProps) {
  const { post, neighborsByTag } = props;

  let newer = post.newer;
  let older = post.older;

  if (post.pinNeighbors) ({ newer, older } = post.pinNeighbors);

  if (neighborsByTag) {
    const newLocal = post.neighborsByTag?.[neighborsByTag];
    newer = newLocal?.newer;
    older = newLocal?.older;
  }

  return (
    <>
      <PostInfo title={post.title} date={formatPostDate(post.date)} />
      {!post.noThumbnail && (
        <Thumbnail src={getPostThumbnailUrl(props.type, props.id)} />
      )}
      <PostMarkdown content={post.content} type={props.type} id={props.id} />
      <hr className="my-5 text-slate-300" />
      <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">
        <NavigationButton neighbor={newer} icon={<ArrowLeft />}>
          Новіша публікація
        </NavigationButton>
        <NavigationButton
          neighbor={older}
          icon={<ArrowRight />}
          iconPosition="end"
        >
          Старіша публікація
        </NavigationButton>
      </div>
    </>
  );
}

function NavigationButton(props: {
  neighbor?: string;
  icon: ReactElement;
  iconPosition?: "start" | "end";
  children: ReactNode;
}) {
  return (
    <Link
      to="."
      params={{ id: props.neighbor }}
      resetScroll={false}
      disabled={!props.neighbor}
      className={cn(
        "flex items-center justify-center gap-1 rounded-2xl border border-gray-300 p-3 aria-disabled:opacity-50",
        props.iconPosition === "end" && "flex-row-reverse",
      )}
    >
      {props.icon}
      {props.children}
    </Link>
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
