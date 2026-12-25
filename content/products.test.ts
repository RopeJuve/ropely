import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { siteCopy } from "@/content/copy";
import { plateVistaDetails, plateVistaShots } from "@/content/products";

/** a PNG's width and height sit at bytes 16-23 of its IHDR chunk */
function pngSize(file: string) {
  const header = readFileSync(join(process.cwd(), "public", file));
  return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
}

const screenshots = [...Object.values(plateVistaShots), ...Object.values(plateVistaDetails)];

describe("product screenshots", () => {
  it.each(screenshots.map((shot) => [shot.src, shot] as const))("%s exists at its declared size", (_, shot) => {
    expect(pngSize(shot.src)).toEqual({ width: shot.width, height: shot.height });
  });

  it.each(Object.entries(siteCopy))("gives every described screenshot alt text in %s", (_, copy) => {
    for (const alt of Object.values(copy.plateVista.screens)) expect(alt.length).toBeGreaterThan(20);
  });
});
