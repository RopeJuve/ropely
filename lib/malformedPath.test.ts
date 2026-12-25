import { describe, expect, it } from "vitest";

import { malformedPath } from "@/lib/malformedPath";

const isMalformed = (path: string) => new RegExp(`^${malformedPath}$`, "i").test(path);

function canBeDecoded(path: string) {
  try {
    decodeURIComponent(path);
    return true;
  } catch {
    return false;
  }
}

const byte = (value: number) => `%${value.toString(16).padStart(2, "0")}`;
const bytes = Array.from({ length: 256 }, (_, value) => value);
/** the edges of the ranges UTF-8 allows after a first byte */
const edges = [0x7f, 0x80, 0x8f, 0x90, 0x9f, 0xa0, 0xbf, 0xc0].map(byte);

describe("malformedPath", () => {
  it.each(["", "products/plate-vista", "%D0%BC%d0%ba", "100%25", "a%2Fb", "%E2%82%AC", "%F0%9F%98%80"])(
    "leaves %j alone",
    (path) => expect(isMalformed(path)).toBe(false),
  );

  it.each(["%", "%E0%A4%A", "%zz", "products/%FF", "%D0", "%D0/%BC", "%C0%AF", "%ED%A0%80"])("finds %j", (path) =>
    expect(isMalformed(path)).toBe(true),
  );

  it("agrees with decodeURIComponent on every first byte", () => {
    const paths = bytes.flatMap((first) => [
      byte(first),
      ...edges.flatMap((second) => [
        `${byte(first)}${second}`,
        `${byte(first)}${second}%80`,
        `${byte(first)}${second}%80%bf`,
      ]),
    ]);

    expect(paths.filter((path) => isMalformed(path) === canBeDecoded(path))).toEqual([]);
  });
});
