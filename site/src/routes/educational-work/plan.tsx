import { createFileRoute } from "@tanstack/react-router";
import { Embed } from "~/components/embed";

export const Route = createFileRoute("/educational-work/plan")({
  component: RouteComponent,
  staticData: {
    title: "План виховної роботи",
  },
});

function RouteComponent() {
  return (
    <Embed src="https://drive.google.com/file/d/13obRdZlOjj_JsPpaE5KAKNdaqE7MQ1V4/preview" />
  );
}
