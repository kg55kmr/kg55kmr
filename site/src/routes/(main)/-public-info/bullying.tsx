import { Accordion } from "~/components/accordion";
import { Embed } from "~/components/embed";
import { groups } from "~/data/bullying";
import { employees } from "~/data/employees";

const items = groups.flatMap((g) =>
  g.documents.map((v) => ({ ...v, url: v.url.replace("view", "preview") })),
);

export function Bullying() {
  const name = employees.byPosition("заступник директора з виховної роботи")[0]
    .name;
  return (
    <>
      <div className="font-roboto-condensed my-2 rounded-md border border-gray-300 bg-green-50 p-2">
        <b>{name}</b>: відповідальна особа за оперативне реагування у випадку
        звернення щодо фактів булінгу (цькуванню)
        <br />
        <b>телефон:</b> <span className="text-red-600">(096) 095-04-11</span>
      </div>
      <Accordion>
        {items.map((v) => (
          <Accordion.Item key={v.title} title={v.title}>
            <Embed src={v.url} />
          </Accordion.Item>
        ))}
      </Accordion>
    </>
  );
}
