import { linkOptions } from "@tanstack/react-router";
import type { Section } from "./types";

export const library: Section = {
  items: [
    {
      title: "Про бібліотеку",
      items: linkOptions([
        { to: "/library" },
        { to: "/library/annual-plan" },
        { to: "/library/portfolio" },
      ]),
    },
  ],
};
