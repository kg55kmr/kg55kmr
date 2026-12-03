import { createFileRoute } from "@tanstack/react-router";
import { Embed } from "~/components/embed";
import { Tabs } from "~/components/tabs";

export const Route = createFileRoute(
  "/occupational-safety/health-and-safety-action-plan",
)({
  component: RouteComponent,
  staticData: { title: "Плани заходів з безпеки та охорони праці" },
});

function RouteComponent() {
  return (
    <Tabs>
      <Tabs.Tab title="Комплексний план заходів" value="1">
        <Embed src="https://drive.google.com/file/d/1zSA0K3MZFIOaa459vule74bW0NS7PA4p/preview" />
      </Tabs.Tab>
      <Tabs.Tab title="План заходів з безпеки та охорони праці" value="2">
        <Embed src="https://drive.google.com/file/d/18vZ8nw6rLfkcsfColXmmJ68R8w_9csuU/preview" />
      </Tabs.Tab>
      <Tabs.Tab title="План заходів з безпеки та охорони праці" value="3">
        <Embed src="https://drive.google.com/file/d/1Ktn_FYEQ2O1od3tShWQ6UdrahbT0Wxb4/preview" />
      </Tabs.Tab>
    </Tabs>
  );
}
