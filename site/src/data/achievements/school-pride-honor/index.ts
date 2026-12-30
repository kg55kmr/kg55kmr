import { filenames } from "~/lib/utils";
import type { Years } from "./types";

export const data = filenames(
  import.meta.glob<Years>("./20??-20??.ts", {
    eager: true,
    import: "data",
  }),
).toReversed();
