import { createFileRoute } from "@tanstack/react-router";
import { Embed } from "~/components/embed";

export const Route = createFileRoute(
  "/educational-work/falcon-dzhura/guidelines",
)({
  component: RouteComponent,
  staticData: {
    title: "Методичні рекомендації",
  },
});

function RouteComponent() {
  return (
    <Embed src="https://drive.google.com/file/d/1cstZTBHifWhHXxFI7Kp1isxrptRcpGVB/preview" />
  );
}
