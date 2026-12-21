import { createFileRoute } from "@tanstack/react-router";
import { postIdSchema } from "~/lib/validate";

export const Route = createFileRoute("/educational-work/ca-primrose/news")({
  validateSearch: postIdSchema,
  staticData: {
    title: 'Новини ДЮГО "Первоцвіт"',
    shortTitle: "Новини",
  },
});
