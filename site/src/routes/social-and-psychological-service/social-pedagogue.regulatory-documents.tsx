import { createFileRoute } from "@tanstack/react-router";
import { RegulatoryDocuments } from "~/components/regulatory-documents";
import { documents } from "~/data/regulatory-documents/sections/social-pedagogue";

export const Route = createFileRoute(
  "/social-and-psychological-service/social-pedagogue/regulatory-documents",
)({
  component: RouteComponent,
  staticData: {
    title: "Нормативні документи",
  },
});

function RouteComponent() {
  return <RegulatoryDocuments items={documents} />;
}
