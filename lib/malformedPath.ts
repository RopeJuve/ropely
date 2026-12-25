/*
 * Addresses that can't be decoded, such as "/%E0%A4%A". Next.js can't match them to app/[language] and would answer
 * with a server error, so next.config.ts sends them to the 404 page.
 */

const following = "%[89ab][0-9a-f]";

/** everything decodeURIComponent() accepts: plain characters, and escapes that spell out a UTF-8 character */
const decodable = [
  "[^%]",
  "%[0-7][0-9a-f]",
  `%(?:c[2-9a-f]|d[0-9a-f])${following}`,
  `%e0%[ab][0-9a-f]${following}`,
  `%ed%[89][0-9a-f]${following}`,
  `%e[1-9abcef]${following}${following}`,
  `%f0%[9ab][0-9a-f]${following}${following}`,
  `%f[1-3]${following}${following}${following}`,
  `%f4%8[0-9a-f]${following}${following}`,
].join("|");

/** the source of a case-insensitive pattern for a path, or the rest of one, that can't be decoded */
export const malformedPath = `(?!(?:${decodable})*$).*`;
