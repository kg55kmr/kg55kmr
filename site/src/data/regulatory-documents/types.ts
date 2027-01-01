import type { DocumentId } from "./documents";
import type { DocRef } from "./registry";

// Документи без номера чи дати поки лишаються в старому форматі (див. коментарі TODO у файлах).
export type LegacyItem = { title: string; url: string };

// Елемент розділу: посилання за id ("id" або { id, hash?, note? }) або старий запис.
export type RegulatoryItem = DocRef<DocumentId> | LegacyItem;

export type RegulatoryDocuments = RegulatoryDocumentSection[];

export type RegulatoryDocumentSection = {
  section: string;
  items: RegulatoryItem[] | RegulatoryDocumentSection[];
};

export function isItems(
  items: RegulatoryItem[] | RegulatoryDocumentSection[],
): items is RegulatoryItem[] {
  if (items.length === 0) return true;
  const first = items[0];
  return typeof first === "string" || !("section" in first);
}

export function isLegacyItem(item: RegulatoryItem): item is LegacyItem {
  return typeof item === "object" && "url" in item;
}
