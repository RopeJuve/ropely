import { describe, expect, it } from "vitest";

import { modes, open, pageAddress, pagePaths, request } from "@/site-check/site";

type Face = { family: string; files: string[]; range: string };

const isCyrillic = ({ range }: Face) => /U\+0?4\d\d/i.test(range);

/** the page's styles, its web fonts and the font families its <html> element names */
async function openFonts(build: Parameters<typeof open>[0], address: string) {
  const { page } = await open(build, address);
  const sheets = Array.from(page.querySelectorAll("link[rel=stylesheet]"), (link) => link.getAttribute("href") ?? "");
  const css = (await Promise.all(sheets.map(async (href) => (await request(build, href)).text()))).join("\n");

  const faces = Array.from(css.matchAll(/@font-face\s*{([^}]*)}/g), ([, rule = ""]): Face => {
    const value = (property: string) => new RegExp(`(?:^|;)\\s*${property}:([^;]*)`).exec(rule)?.[1]?.trim() ?? "";
    return {
      family: value("font-family").replace(/["']/g, ""),
      files: Array.from(rule.matchAll(/([\w.~-]+\.woff2)/g), ([, file = ""]) => file),
      range: value("unicode-range"),
    };
  }).filter(({ files }) => files.length > 0);

  const families = Array.from(page.documentElement.classList)
    .flatMap((name) => css.split(`.${name}{`).slice(1))
    .map((rest) => rest.slice(0, rest.indexOf("}")))
    .join();
  const preloaded = Array.from(page.querySelectorAll("link[rel=preload][as=font]"), (link) =>
    link.getAttribute("href"),
  );
  return { faces, families, preloaded };
}

describe.each(modes)("$name", ({ build, served }) => {
  const pages = served.flatMap((language) =>
    pagePaths.map((path) => ({ language, address: pageAddress(language, path) })),
  );

  it.each(pages)("preloads no Cyrillic font on $address", async ({ address }) => {
    const { faces, preloaded } = await openFonts(build, address);
    const cyrillicFiles = faces.filter(isCyrillic).flatMap(({ files }) => files);

    expect(preloaded.length).toBeGreaterThan(0);
    expect(cyrillicFiles.length).toBeGreaterThan(0);
    expect(cyrillicFiles.filter((file) => preloaded.some((href) => href?.endsWith(file)))).toEqual([]);
  });

  it.each(pages)("offers the fonts made for Cyrillic on $address only if it is Macedonian", async (page) => {
    const { faces, families } = await openFonts(build, page.address);
    const madeForCyrillic = faces.filter(
      (face) => isCyrillic(face) && faces.every((other) => other.family !== face.family || isCyrillic(other)),
    );

    expect(madeForCyrillic).toHaveLength(2);
    for (const { family } of madeForCyrillic) expect(families.includes(family), family).toBe(page.language === "mk");
  });
});
