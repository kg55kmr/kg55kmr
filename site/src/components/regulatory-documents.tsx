import { Fragment } from "react/jsx-runtime";
import { toLink } from "~/data/regulatory-documents/links";
import {
  type RegulatoryDocumentSection,
  type RegulatoryDocuments as RegulatoryDocumentsType,
  type RegulatoryItem,
  isItems,
} from "~/data/regulatory-documents/types";
import { ExternalLink } from "./link";
import { Tabs } from "./tabs";

export function RegulatoryDocuments(props: { items: RegulatoryDocumentsType }) {
  if (props.items.length === 1) {
    return <Items section={props.items[0]} />;
  }

  return (
    <Tabs orientation="vertical" defaultValue={props.items[0].section}>
      {props.items.map((section) => (
        <Tabs.Tab key={section.section} title={section.section} value={section.section}>
          <Items section={section} />
        </Tabs.Tab>
      ))}
    </Tabs>
  );
}

function Items({ section }: { section: RegulatoryDocumentSection }) {
  if (isItems(section.items))
    return (
      <ul className="ml-8 list-disc">
        {section.items.map((item, i) => (
          <li key={i.toString()}>
            <Item item={item} />
          </li>
        ))}
      </ul>
    );

  return section.items.map((item) => (
    <Fragment key={item.section}>
      <h1 className="my-4 font-bold first:mt-0">{item.section}</h1>
      <Items section={item} />
    </Fragment>
  ));
}

function Item(props: { item: RegulatoryItem }) {
  const { text, href } = toLink(props.item);
  return <ExternalLink href={href}>{text}</ExternalLink>;
}
