import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

/** `npm run check:site`: requests pages from the built site; run `npm run build` first. See CODING_STANDARDS.md, "Tests" */
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./", import.meta.url)) },
  },
  test: {
    // only for DOMParser; every page is requested over HTTP
    environment: "jsdom",
    globalSetup: ["./site-check/serve.ts"],
    include: ["site-check/**/*.check.ts"],
  },
});
