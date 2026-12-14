import { createFileRoute } from "@tanstack/react-router";
import { ImageKitCarousel } from "~/components/carousel";
import { YouTube } from "~/components/youtube";

export const Route = createFileRoute(
  "/educational-work/ca-primrose/presentations",
)({
  component: RouteComponent,
  staticData: {
    title: "Презентації про роботу «Первоцвіту»",
    shortTitle: "Презентації",
  },
});

function RouteComponent() {
  return (
    <div>
      <ImageKitCarousel path="educational-work/primrose" />
      <YouTube videoId="4r8PUk13xLU" />
      <YouTube videoId="jaxjlIoR46w" />
    </div>
  );
}
