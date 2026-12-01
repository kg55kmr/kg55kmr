import type { Post, PostType } from "posts";
import { formatPostDate, getPostThumbnailUrl } from "~/lib/posts";
import { PostInfo } from "../post-info";
import { PostMarkdown } from "./markdown";

export function ViewPost(props: { type: PostType; id: string; post: Post }) {
  const { post } = props;
  return (
    <>
      <Frontmatter
        type={props.type}
        id={props.id}
        title={post.title}
        date={formatPostDate(post.date)}
        thumbnail={!post.noThumbnail}
      />
      <PostMarkdown content={post.content} type={props.type} id={props.id} />
    </>
  );
}

function Frontmatter(props: {
  type: string;
  id: string;
  title: string;
  date: string;
  thumbnail: boolean;
}) {
  return (
    <>
      {props.thumbnail && (
        <Thumbnail src={getPostThumbnailUrl(props.type, props.id)} />
      )}
      <PostInfo title={props.title} date={props.date} />
    </>
  );
}

function Thumbnail(props: { src: string }) {
  return (
    <img
      src={props.src}
      className="mx-auto mb-(--main-offset) max-h-80 rounded-md border object-contain drop-shadow-lg drop-shadow-black/50 sm:h-80"
    />
  );
}
