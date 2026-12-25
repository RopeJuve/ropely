import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import jsxA11y from "eslint-plugin-jsx-a11y";
import { defineConfig, globalIgnores } from "eslint/config";

// Import rules shared by every file. A later block that sets no-restricted-imports replaces the whole
// option list rather than merging it, so the layer blocks below repeat these.
const baseImportPatterns = [
  { group: ["../*"], message: "Use the @/ alias instead of parent-relative imports." },
  { group: ["*.module.css"], message: "Style with Tailwind classes; CSS modules are not used." },
];

// See CODING_STANDARDS.md. Run with `npm run lint` (warnings fail the check).
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // eslint-config-next already registers the jsx-a11y plugin; raise it to the strict rule set.
    files: ["**/*.{js,jsx,ts,tsx}"],
    rules: {
      ...jsxA11y.flatConfigs.strict.rules,
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/consistent-type-definitions": ["error", "type"],
      "@typescript-eslint/consistent-type-imports": ["error", { fixStyle: "inline-type-imports" }],
      "no-restricted-imports": ["error", { patterns: baseImportPatterns }],
    },
  },
  {
    // Units: rem for sizes and spacing; px only for hairlines (3px or less). CODING_STANDARDS.md, "Units".
    files: ["app/**/*.tsx", "components/**/*.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        ...["Literal[value", "TemplateElement[value.cooked"].map((attribute) => ({
          selector: `${attribute}=/(^|[^0-9.])([4-9]|[1-9][0-9]+)(\\.[0-9]+)?px/]`,
          message: "Use rem (or the Tailwind spacing scale) instead of px. px is only for hairlines of 3px or less.",
        })),
      ],
    },
  },
  {
    // Project structure: dependencies point one way (CODING_STANDARDS.md, "Project structure").
    files: ["lib/**/*.ts"],
    ignores: ["**/*.test.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            ...baseImportPatterns,
            {
              group: ["react", "react-dom", "next", "next/*"],
              allowTypeImports: true,
              message: "lib/ is plain TypeScript; import only types from React or Next.",
            },
            { group: ["@/components/*", "@/hooks/*", "@/app/*"], message: "lib/ may only import lib/ and content/." },
          ],
        },
      ],
    },
  },
  {
    files: ["content/**/*.ts"],
    // tests check content against the files it names, so they may read the disk
    ignores: ["**/*.test.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            ...baseImportPatterns,
            {
              regex: "^(?!@/content/).+",
              allowTypeImports: false,
              message: "content/ holds data only; it may import nothing but other content/ files.",
            },
          ],
        },
      ],
    },
  },
  {
    // Components are given their part of the copy, in one language; only app/ chooses the language.
    files: ["components/**/*.tsx"],
    ignores: ["**/*.test.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            ...baseImportPatterns,
            {
              group: ["@/content/copy", "@/content/copy/*"],
              allowTypeImports: true,
              message: "Take the copy as a prop; only app/ imports a language's copy.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["components/ui/**/*.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            ...baseImportPatterns,
            {
              group: ["@/components/sections/*", "@/content/*"],
              message: "ui/ blocks are generic; pass data in through props instead.",
            },
          ],
        },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".agents/**",
    ".claude/**",
    ".impeccable/**",
    ".cursor/**",
    ".pi/**",
  ]),
]);
