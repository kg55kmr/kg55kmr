import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/educational-work/falcon-dzhura/news")({
  staticData: {
    title: "Новини «Сокіл» («Джура»)",
    shortTitle: "Новини",
  },
});
