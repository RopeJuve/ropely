import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { plateVistaFlow } from "@/content/plateVista";
import { products, type Screenshot } from "@/content/products";

/** a PNG's width and height sit at bytes 16-23 of its IHDR chunk */
function pngSize(file: string) {
  const header = readFileSync(join(process.cwd(), "public", file));
  return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
}

const screenshots: Screenshot[] = [
  ...products.map((product) => product.preview),
  ...plateVistaFlow.flatMap((step) => step.shots),
];

describe("product screenshots", () => {
  it.each(screenshots.map((shot) => [shot.src, shot] as const))("%s exists at its declared size", (_, shot) => {
    expect(pngSize(shot.src)).toEqual({ width: shot.width, height: shot.height });
  });

  it("gives every flow screenshot alt text", () => {
    for (const shot of plateVistaFlow.flatMap((step) => step.shots)) expect(shot.alt.length).toBeGreaterThan(20);
  });
});
