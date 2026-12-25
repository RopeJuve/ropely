import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// the checks expect the settings `npm run build` was given
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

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
