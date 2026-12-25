import { execFile, spawn, type ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";
import { join } from "node:path";
import { promisify } from "node:util";
import type { TestProject } from "vitest/node";

import type { SiteAddresses } from "@/site-check/site";
import { siteUrls } from "@/site-check/siteUrls";

/*
 * Serves the site twice for the checks, each on a free port:
 * - published: the build in .next that `npm run build` made, as visitors get it
 * - preview: a second build with SHOW_UNAPPROVED_LANGUAGES on, because the setting is read while building. It goes in
 *   its own folder and takes a few seconds.
 */

const next = join("node_modules", "next", "dist", "bin", "next");
const previewDir = ".next/preview";

function environment(settings: Record<string, string>): NodeJS.ProcessEnv {
  return { ...process.env, NODE_ENV: "production", SHOW_UNAPPROVED_LANGUAGES: "", ...settings };
}

function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once("error", reject);
    probe.listen(0, () => {
      const address = probe.address();
      probe.close(() =>
        address && typeof address === "object" ? resolve(address.port) : reject(new Error("No free port")),
      );
    });
  });
}

async function buildPreview() {
  const env = environment({
    SHOW_UNAPPROVED_LANGUAGES: "true",
    NEXT_DIST_DIR: previewDir,
    // with the slash people tend to leave at the end
    NEXT_PUBLIC_SITE_URL: `${siteUrls.preview}/`,
  });
  await promisify(execFile)(process.execPath, [next, "build"], { env });
}

/** starts `next start` for a build and waits until it answers */
async function serve(distDir: string, servers: ChildProcess[]): Promise<string> {
  const port = await freePort();
  // the preview setting stays off here: a build must not depend on it once it is made
  const server = spawn(process.execPath, [next, "start", "--port", String(port)], {
    env: environment({ NEXT_DIST_DIR: distDir }),
    stdio: ["ignore", "ignore", "inherit"],
  });
  servers.push(server);

  const origin = `http://localhost:${port}`;
  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null) throw new Error(`The server for ${distDir} stopped before it answered.`);
    const answered = await fetch(origin).then(
      () => true,
      () => false,
    );
    if (answered) return origin;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`The server for ${distDir} didn't answer within 10 seconds.`);
}

async function stop(server: ChildProcess) {
  if (server.exitCode !== null || server.signalCode !== null) return;
  const stopped = new Promise((resolve) => server.once("exit", resolve));
  server.kill();
  await stopped;
}

export default async function setup(project: TestProject) {
  if (!existsSync(".next/BUILD_ID")) throw new Error("There is no build to check. Run `npm run build` first.");

  const servers: ChildProcess[] = [];
  const stopAll = () => Promise.all(servers.map(stop));
  try {
    const [published, preview] = await Promise.all([
      serve(".next", servers),
      buildPreview().then(() => serve(previewDir, servers)),
    ]);
    project.provide("siteAddresses", { published, preview } satisfies SiteAddresses);
  } catch (error) {
    await stopAll();
    throw error;
  }
  return async () => {
    await stopAll();
  };
}
