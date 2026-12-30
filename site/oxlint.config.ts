import pluginRouter from "@tanstack/eslint-plugin-router";
import { type OxlintConfig, defineConfig } from "oxlint";
import baseConfig from "../.oxlintrc.json" with { type: "json" };

export default defineConfig({
  extends: [baseConfig as unknown as OxlintConfig],
  jsPlugins: ["@tanstack/eslint-plugin-router"],
  rules: { ...pluginRouter.configs.recommended.rules },
});
