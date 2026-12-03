import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import { ExternalLink } from "~/components/link";
import { type Group, groups } from "~/data/bullying";

export const Route = createFileRoute(
  "/educational-work/safe-educational-environment/bullying-prevention-and-response",
)({
  component: RouteComponent,
  staticData: {
    title: "Запобігання та протидія булінгу",
  },
});

function DocumentGroup({ group }: { group: Group }) {
  return (
    <section className="flex flex-col gap-3">
      <div>
        <h1 className="font-roboto-condensed text-lg font-bold">
          {group.title}
        </h1>
      </div>
      <ul className="flex flex-col gap-2">
        {group.documents.map((d) => (
          <li
            key={d.url}
            className="flex items-center gap-3 rounded-xl border border-slate-200 p-3"
          >
            <FileText className="size-10 shrink-0 rounded-2xl bg-blue-100 p-2 text-blue-500" />
            <div className="min-w-0">
              <ExternalLink href={d.url} unstyled>
                {d.title}
              </ExternalLink>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function RouteComponent() {
  return (
    <div className="flex flex-col gap-8">
      {groups.map((g) => (
        <DocumentGroup key={g.title} group={g} />
      ))}
    </div>
  );
}

