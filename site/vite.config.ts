import path from "path";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, searchForWorkspaceRoot } from "vite";
import staticAssets from "vite-static-assets-plugin";

export default defineConfig(({ mode }) => {
  const isDev = mode === "development";
  const postsRoot = path.resolve("../../posts");

  return {
    server: {
      port: 3000,
      host: true,
      fs: {
        allow: isDev ? [searchForWorkspaceRoot(process.cwd()), postsRoot] : undefined,
      },
    },
    resolve: {
      tsconfigPaths: true,
    },
    define: {
      __POSTS__: isDev ? JSON.stringify(postsRoot) : undefined,
    },
    plugins: [tailwindcss(), staticAssets(), tanstackStart(), nitro(), react()],
  };
});
