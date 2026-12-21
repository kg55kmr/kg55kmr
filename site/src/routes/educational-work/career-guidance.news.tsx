import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/educational-work/career-guidance/news")({
  staticData: {
    title: "Новини профорієнтації",
    shortTitle: "Новини",
  },
});
