import type { RegulatoryItem } from "./types";
import { registry } from "./documents";
import { labelOf, resolveRef } from "./registry";

export type Link = { text: string; href: string; note?: string };

// Перетворює будь-який елемент розділу на текст і адресу для відображення.
export function toLink(item: RegulatoryItem): Link {
  if (typeof item !== "string" && "url" in item)
    return { text: item.title, href: item.url }; // старий запис
  const { record, href, note } = resolveRef(registry, item);
  return { text: labelOf(record), href, note };
}
