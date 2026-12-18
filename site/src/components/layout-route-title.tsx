import type { ReactElement } from "react";
import { type LinkOptions, useMatches } from "@tanstack/react-router";
import { useRouteTitle } from "~/hooks/use-sections";
import { useSticky } from "~/hooks/use-sticky";
import { Link } from "./link";

export function LayoutRouteTitle() {
  const title = useRouteTitle();
  const ref = useSticky();
  const backRoute = useMatches({
    select: (s) => s.at(-1)?.staticData.backRoute,
  });

  return (
    <div
      ref={ref}
      className="z-1 flex w-full items-center justify-center overflow-x-clip border-y border-blue-500 bg-blue-50 py-2"
    >
      <Wrapper backRoute={{ to: backRoute }}>
        <h1 className="font-roboto-condensed overflow-x-clip text-center text-xl whitespace-pre">
          {title ?? <>...</>}
        </h1>
      </Wrapper>
    </div>
  );
}

function Wrapper(props: { backRoute: LinkOptions; children: ReactElement }) {
  if (props.backRoute.to)
    return <Link {...props.backRoute}>{props.children}</Link>;
  return props.children;
}
