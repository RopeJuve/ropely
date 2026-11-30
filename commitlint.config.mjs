// Commit messages: type(scope): subject. See CODING_STANDARDS.md, "Git".
const config = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      ["feat", "fix", "style", "refactor", "perf", "test", "docs", "chore", "ci", "build", "revert"],
    ],
    // Optional, but when present it must name a part of the site or the repo.
    "scope-enum": [
      2,
      "always",
      [
        "header",
        "hero",
        "services",
        "software",
        "audience",
        "process",
        "pricing",
        "faq",
        "contact",
        "footer",
        "form",
        "workflow",
        "products",
        "content",
        "design-system",
        "seo",
        "a11y",
        "deps",
        "tooling",
        "ci",
        "docs",
      ],
    ],
    "header-max-length": [2, "always", 72],
  },
};

export default config;
