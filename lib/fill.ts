import type { Template } from "@/content/copy/types";

/** replaces each {placeholder} in a piece of copy with its value */
export function fill<Key extends string>(template: Template<Key>, values: Record<Key, string | number>): string {
  const replacements = new Map(Object.entries<string | number>(values));
  return template.replace(/\{(\w+)\}/g, (placeholder, key: string) => String(replacements.get(key) ?? placeholder));
}
