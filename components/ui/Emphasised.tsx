type EmphasisedProps = { text: readonly (string | { emphasis: string })[] };

/** running text in which some words stand out, as <em>; the element around it says how they look */
export function Emphasised({ text }: EmphasisedProps) {
  return text.map((part) => (typeof part === "string" ? part : <em key={part.emphasis}>{part.emphasis}</em>));
}
