import type { ReactNode } from "react";

export function LayoutArticle(props: { children: ReactNode }) {
  return (
    <div className="-m-(--main-offset) bg-gray-100 p-(--main-offset)">
      <div className="mx-auto max-w-5xl rounded-lg border border-gray-300 bg-white p-4">
        {props.children}
      </div>
    </div>
  );
}
