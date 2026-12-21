import { useMatches, useRouter } from "@tanstack/react-router";
import { cn } from "cn";
import {
  type ReactElement,
  type ReactNode,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useRouteTitle, useSection } from "~/hooks/use-sections";
import { useStickyOffset } from "~/hooks/use-sticky";
import { LayoutFooter } from "./footer";
import { LayoutHeader } from "./header";
import { LayoutMenu } from "./menu";
import { LayoutRouteTitle } from "./route-title";

type Props = {
  background: string;
  aspectRatio: string;
  headerExtra?: ReactElement;
  children: ReactNode;
};

export function Layout(props: Props) {
  const routeTitle = useRouteTitle();
  const section = useSection();
  const sectionTitle = section.id !== "/(main)" ? section.title : undefined;
  return (
    <>
      <title>{routeTitle}</title>
      <LayoutMenu />
      <LayoutHeader
        sectionTitle={sectionTitle}
        background={props.background}
        aspectRatio={props.aspectRatio}
      />
      {props.headerExtra}
      <LayoutRouteTitle />
      <ScrollToContent>{props.children}</ScrollToContent>
      <LayoutFooter />
    </>
  );
}

function ScrollToContent(props: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null!);
  const initialSectionId = useMatches({ select: (s) => s[1].routeId });
  const prevSectionId = useRef(initialSectionId);
  const { history, matchRoutes } = useRouter();
  const [push, setPush] = useState<{ isSectionChange?: boolean } | null>(null);
  const offset = useStickyOffset();
  const gray = useMatches({
    select: (matches) => matches.some((m) => m.staticData.gray),
  });

  useLayoutEffect(() => {
    if (push === null) return;
    const top = push.isSectionChange ? 0 : ref.current.offsetTop - offset;
    window.scrollTo({ top, behavior: "instant" });
  }, [offset, push]);

  useLayoutEffect(
    () =>
      history.subscribe(({ action, location }) => {
        const sectionId = matchRoutes(location.pathname)[1].routeId;
        if (prevSectionId.current !== sectionId) {
          prevSectionId.current = sectionId;
          setPush({ isSectionChange: true });
          return;
        }

        if (action.type === "PUSH") setPush({});
      }),
    [history, matchRoutes],
  );

  return (
    <main
      ref={ref}
      style={{ "--main-offset": "1rem" }}
      className={cn("font-main p-(--main-offset)", gray && "bg-gray-100")}
    >
      {props.children}
    </main>
  );
}

export function Article(props: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-5xl rounded-lg border border-gray-300 bg-white p-4">
      {props.children}
    </div>
  );
}
