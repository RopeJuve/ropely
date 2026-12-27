# Coding standards

How code is written in this repo: the Ropely marketing site (Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4). These rules apply to people and AI agents alike. Design and content rules live in [DESIGN.md](DESIGN.md) and [PRODUCT.md](PRODUCT.md). This file points to them rather than repeating them.

Anything marked **(enforced)** is checked by tooling. Everything else is checked in review.

## Before you commit

```bash
npm run check   # typecheck + lint + format check + tests; must pass
```

- On every commit, a pre-commit hook (Husky + lint-staged) runs Prettier and `eslint --fix` on the staged files. **(enforced)** Don't skip it with `--no-verify`.
- CI runs `npm run check`, `npm run build` and `npm run check:site` on every pull request (`.github/workflows/check.yml`). **(enforced)**
- `npm run check:site` requests pages from the built site (see Tests). Run it after `npm run build` when you change routes, links, metadata or languages.
- Other scripts: `npm run format` (write formatting), `npm run lint:fix`, `npm run test:watch`.

## Git

- Work on short-lived branches off `main`, named `<type>/<short-description>` (`feat/hero-outcomes`, `fix/form-focus`), and merge back through a pull request.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/) as `type(scope): subject`. **(enforced:** commitlint runs in the `commit-msg` hook and checks pull request titles in CI; rules in [commitlint.config.mjs](commitlint.config.mjs)**)**

  ```
  feat(hero): add outcome strip below the actions
  fix(form): focus the first invalid field
  chore(deps): update next to 16.5
  docs: explain the content folder
  ```

- **Types:** `feat` (something new for the visitor), `fix` (a bug), `style` (visual/design change, no new behaviour), `refactor` (no visible change), `perf`, `test`, `docs`, `chore`, `ci`, `build`, `revert`.
- **Scopes** are optional. Leave the scope out for a change that spans the whole site. When you use one, it must be one of:
  - page parts: `header`, `hero`, `services`, `software`, `audience`, `process`, `pricing`, `faq`, `contact`, `footer`, `form`, `workflow`, `products` (the products list and product pages)
  - cross-cutting: `content` (copy in `content/`), `design-system` (tokens, `globals.css`, `components/ui`), `seo`, `a11y`
  - repo: `deps`, `tooling`, `ci`, `docs`

  To add a scope, add it to `commitlint.config.mjs` and to this list in the same commit.
- **Subject:** imperative, starts lowercase, no closing full stop. The whole header is at most 72 characters. Where possible, say what changed for the visitor (`fix(hero): keep the CTA in view on short laptop screens`), not what the code did.
- **Body (optional):** explain _why_, wrapped at 72 characters. Breaking changes get a `BREAKING CHANGE:` footer.
- One logical change per commit. Formatting-only or file-move commits are kept separate from behaviour changes so the diff can be reviewed.
- Pull request titles follow the same format, because they become the squash-merge commit.
- Never commit secrets, `.env*.local`, or `.claude/settings.local.json`.

## TypeScript

- `strict`, `noUncheckedIndexedAccess` and `noFallthroughCasesInSwitch` are on. **(enforced)**
- No `any`. **(enforced)** Use `unknown` and narrow it instead.
- No `as` casts in components. The only sanctioned casts live in small helpers. For example, CSS custom properties go through `cssVars()` in [lib/cssVars.ts](lib/cssVars.ts), never `as React.CSSProperties`.
- Use `type`, not `interface`. **(enforced)** Type-only imports are marked as such (`import type { Metadata } from "next"`). **(enforced)**
- Use the `@/` alias, never parent-relative imports such as `../`. **(enforced)** The one exception is the import of `content/languages` in [lib/languages.ts](lib/languages.ts): `next.config.ts` loads that file too, and its loader resolves `@/` only from the project's root.

## Formatting

- Prettier with a print width of 120 and its other defaults (double quotes, semicolons, trailing commas). **(enforced)**
- `prettier-plugin-tailwindcss` sorts class names in `className`, and in `cx()` calls. **(enforced)** Don't hand-sort classes.
- Imports are sorted automatically into three groups: packages (`react`, `next/…`), then `@/` imports, then relative imports such as `./globals.css`. **(enforced)**
- [.editorconfig](.editorconfig) sets UTF-8, LF line endings and two-space indents for every editor. Never re-save files through a tool that changes the encoding (for example, PowerShell 5's `Set-Content`), because it corrupts characters such as `·` and `©`.
- Markdown files are not auto-formatted, so their prose wrapping is preserved.

## Styling (Tailwind CSS v4)

- **Tokens first.** Brand colours, fonts, radii, easing, breakpoints and animations are defined in `@theme` in [app/globals.css](app/globals.css). Use the token utilities: `bg-violet`, `text-mist`, `border-rule-dark`, `font-display`, `rounded-sm`, `animate-step-in`.
- **Colours by role on the page's own ground.** Use `bg-ground`, `text-ink`, `text-ink-soft`, `text-quiet`, `border-rule`, which change with the visitor's light or dark theme. Inside a `.dark` band, use the brand colours (`text-off-white`, `text-mist`). Don't use Tailwind's `dark:` variant. See DESIGN.md, "Dark theme".
- **No raw hex values in classes.** If a colour is missing, add it to `@theme` and to DESIGN.md first.
- **Arbitrary values are a last resort.** Use them for fluid `clamp()` sizes and one-off geometry such as `text-[clamp(...)]` or `max-w-[34em]`. If the same arbitrary value appears in three places, make it a token (as `py-section` became `--spacing-section`).

### Units

- **rem for everything that has a size:** font sizes, spacing, widths, heights, offsets, `clamp()` bounds and CSS variables. rem scales when a visitor raises their browser's font size, and px does not. **(enforced in `.tsx`:** ESLint rejects class strings with values of 4px or more**)**
- **Prefer the Tailwind spacing scale over an arbitrary rem value.** One step is 0.25rem (4px), and any multiple works, including decimals: `pt-85` (21.25rem), `h-117.5`, `left-1.75`. Write `pt-[21.25rem]` only when the value isn't a multiple of 0.25rem.
- **em** for sizes that should follow the element's own font size: text measures (`max-w-[34em]`), icon offsets inside text (`before:top-[0.5em]`). Use **ch** for line lengths of running text (`max-w-[38ch]`).
- **px only for hairlines of 3px or less:** borders, outlines, `outline-offset`, underline thickness, `translateX(3px)` nudges. These should stay crisp rather than scale.
- Converting: divide px by 16 for rem (`52px` → `3.25rem`), or by 4 for the spacing scale (`52px` → `13`, as in `min-h-13`).
- The same rules apply in `globals.css`. Review checks it, because ESLint doesn't read CSS.

### Breakpoints

- **Only named breakpoints**, defined as rem tokens in `@theme`:

  | Token | Width | Used for |
  | --- | --- | --- |
  | `2xs` | 22.5rem (360px) | used as `max-2xs:`; the header drops "Start a project", which stays in the menu |
  | `xs` | 24rem (384px) | used as `max-xs:`; the smallest phones |
  | `md` | 45rem (720px) | tablet: two-column form, larger nav |
  | `lg` | 56.25rem (900px) | desktop navigation, 12-column section grids, horizontal workflow |
  | `desk` | 64rem (1024px) | the hero's full-height R, the contact section's two columns |
  | `xl` | 68.75rem (1100px) | widest gutter |

- **Never `min-[…px]:` or `max-[…px]:`.** Tailwind sorts one-off breakpoints separately from named ones, so they can silently override each other. This is the bug that broke the hero on laptops. If a layout needs a new width, add a token and a row to this table.
- In CSS, use `@variant md { … }` instead of `@media (min-width: …)` so the CSS and the classes share one source.
- **Classes live inline in JSX.** When a class list is long or reused, give it a named constant near the top of the file (`const h2 = "..."`) or split it across several strings in a `cx()` call. Never use string concatenation with `+` or template literals.
- **Use `cx()` for conditional classes** ([lib/cx.ts](lib/cx.ts)): `cx(base, isOn && "bg-lavender")`. Don't add `clsx`/`classnames`.
- **Custom CSS goes only in `globals.css`**, as a named `@utility`, and only for patterns used in several places or that utilities can't express (`btn`, `text-link`, `container-page`, `hero-geometry`). Base element styles go in `@layer base`.
- No CSS modules, styled-components or inline `style` for anything other than CSS custom properties. **(enforced for CSS modules)**
- Every animation has a `motion-reduce:` fallback.

## Project structure

```
app/                    routes only, and globals.css and the icon, which every language shares
  [language]/           the pages (page.tsx composes sections), layout.tsx and the 404, for every site language
  pageLanguage.ts       the language of the address being rendered
components/
  sections/             one file per page section (Hero, Services, …, SiteHeader, SiteFooter)
  ui/                   small shared building blocks with no business logic (Logo, Monogram, ArrowIcon, SectionHeading, SkipLink)
  *.tsx                 interactive features ("use client"): EnquiryForm, Workflow, LanguageSwitcher
assets/fonts/           the Cyrillic fonts and their licences; loaded by app/[language]/layout.tsx
content/                typed facts that are the same in every language, no JSX and no logic (pricing, products, enquiry, navigation)
  copy/types.ts         the shape every language's copy has (SiteCopy)
  copy/<language>/      one language's copy: index, home, enquiry, workflow, plateVista
lib/                    pure TypeScript: logic and helpers, no React (enquiry, price, fill, address, searchLinks, site, cx, cssVars)
hooks/                  custom React hooks (useSection, useTrackProgress)
site-check/             checks of the built site, run by `npm run check:site`
```

Where does it go?

| You are adding… | Put it in |
| --- | --- |
| A new page section | `components/sections/<Name>.tsx`, then add it to `app/[language]/page.tsx` |
| Any text a visitor sees, hears or finds in search: headings, labels, messages, image descriptions, titles | `content/copy/types.ts`, then every language's folder in `content/copy/` |
| A fact that is the same in every language: a price, an image file and its size, an anchor, a stable key | `content/<topic>.ts` |
| Logic that doesn't need React (validation, formatting, building URLs) | `lib/<topic>.ts` with `lib/<topic>.test.ts` |
| A piece of UI used in two or more places | `components/ui/` |
| Something interactive with its own state | `components/<Name>.tsx`, with `"use client"` |
| A fact about the business that isn't translated (name, inbox) | [lib/site.ts](lib/site.ts) |

Dependencies point one way: `app` → `components/sections` → `components/*` and `components/ui` → `hooks` → `lib` → `content`. `content/` imports nothing except other `content/` files, `lib/` imports at most types from React, and `components/ui/` never imports sections or content. **(enforced)**

### Languages and addresses

- Pages live in `app/[language]/`. German has no prefix: `next.config.ts` rewrites its addresses to `/de` internally and redirects a visitor's `/de` back. Unknown addresses reach `[...unknown]`, which gives the 404 page in the address's language. Addresses that can't be decoded (`/%E0%A4%A`) are rewritten there too ([lib/malformedPath.ts](lib/malformedPath.ts)), because Next.js would answer them with a 500.
- Nothing reads the browser's language, the location or a cookie, and there is no proxy. Pages stay prerendered.
- A page gets its language from `pageLanguage()`; a layout or the 404 uses `layoutLanguage()`. Both are in [app/pageLanguage.ts](app/pageLanguage.ts).
- **Write every link to a page as `addressIn(language, path)`** from [lib/address.ts](lib/address.ts), with the path as it is in German (`/products/plate-vista`, `/#contact`). `pathOf(address)` turns an address back into that path, so `addressIn("en", pathOf(address))` is the page's English counterpart. Anchors within the page stay plain (`#contact`).
- `approvedLanguages` in [content/languages.ts](content/languages.ts) records the approved translations. [lib/languages.ts](lib/languages.ts) derives `publishedLanguages`, the ones this build serves, and `isApproved()`.
- **To review an unapproved language**, build or run the site with `SHOW_UNAPPROVED_LANGUAGES=true`. It is served with `noindex`. The setting is read while building, so changing it needs a new build.
- `languageTags` in [content/languages.ts](content/languages.ts) is how a language is named in every `lang` and `hreflang`: Serbian is `sr-Latn`, though its address is `/sr`.
- **Every page sets `alternates: searchLinks(language, path)`** ([lib/searchLinks.ts](lib/searchLinks.ts)) in its `generateMetadata`: its canonical address, its approved versions, and German as `x-default` once German is approved. A draft names only its own address. Never set it in the layout, because the 404 would inherit it. Full addresses start with `NEXT_PUBLIC_SITE_URL`.

### Translated copy

- `SiteCopy` in [content/copy/types.ts](content/copy/types.ts) describes one language's complete copy. Each language is one folder that exports one `SiteCopy`, so a missing entry fails the type check and translators never edit the same file.
- **Only `app/` picks a language.** A page takes a set from `siteCopy` and hands each section its part (`<Hero copy={copy.home.hero} />`). Components import only types from `content/copy/`. **(enforced)** A section that formats prices also takes `language`.
- Client components receive only the part they show (`<EnquiryForm copy={copy.form} />`), because their props are sent to the browser. Copy is therefore plain data: strings, lists and objects, never functions or JSX.
- **Store copy exactly as it is shown.** Code never changes its case, joins fragments into a sentence or builds a label from another label. Where a value belongs inside a sentence, write a `{placeholder}`, type it as `Template<"placeholder">` and fill it with `fill()` from [lib/fill.ts](lib/fill.ts).
- Never use a label as an identifier. Give the entry a stable key in `content/` (`enquiryNeeds`) and look its label up by that key.
- Prices are stored once, as amounts, in [content/pricing.ts](content/pricing.ts). `formatPrice` in [lib/price.ts](lib/price.ts) writes them for the language.
- Write a non-breaking space as `\u00a0`, so it can be seen in the file.

## Components and files

- **Server Components by default.** Add `"use client"` only to a component that needs state, effects or event handlers, and keep that component as small as possible. Pages, layouts and sections stay server-side.
- **Keep logic out of components.** When a handler does more than wire events to state, move the logic into a pure function in `lib/` and test it there. See `EnquiryForm`, which calls `readEnquiry`, `validateEnquiry` and `buildMailto` from [lib/enquiry.ts](lib/enquiry.ts).
- One component per file, with a PascalCase file name that matches the component (`EnquiryForm.tsx`).
- Use named exports (`export function Workflow`). The exceptions are what Next requires: `page.tsx`, `layout.tsx` and config files use default exports.
- Props get a `type` named `<Component>Props` when there is more than one prop. Prefer a small set of meaningful variants (`tone="dark"`, `size="small"`) over passing class names through.
- Content files export typed, read-only data (`readonly Service[]`, `as const`). Their types describe the content, not the markup: `{ need: "website" }`, not `{ checkboxClassName }`.
- Never name a module-level variable after a global (`process`, `window`, `document`, `name`, `location`).
- Small pure helpers go in `lib/`, with a camelCase file name that matches the main export (`lib/cx.ts`, `lib/cssVars.ts`).
- Next.js 16 differs from older versions. Check `node_modules/next/dist/docs/` before using an API you remember from Next 13–15 (see [AGENTS.md](AGENTS.md)).

## Custom hooks

- Hooks live in `hooks/`, one per file, named `useThing.ts` with a camelCase name that starts with `use`. Their tests sit next to them (`useThing.test.ts`, using `renderHook`).
- Extract a hook only when it holds state or effects **and** either has a second user or makes a component clearly easier to test. A hook that only passes values through to `useState` adds a layer without adding anything.
- Pure logic never goes in a hook. Put it in `lib/` and call it from the hook or component.
- Hooks return a small object or tuple and never JSX. Name the return values from the caller's point of view (`{ status, submit }`).

## Naming

- camelCase for variables, functions and module-level constant data (`services`, `flows`, `emailPattern`). Don't use SCREAMING_CASE.
- PascalCase for components and types.
- Event handlers are `handleX` (`handleSubmit`). Callback props are `onX`.
- Booleans read as questions: `built`, `decorative`, `isOpen`.

## Accessibility, content and design

These are code-level restatements; the source of truth is DESIGN.md and PRODUCT.md.

- Target WCAG 2.2 AA. ESLint runs `jsx-a11y` in strict mode. **(enforced)**
- Use semantic elements first: `<button>` for actions and `<a>` for navigation, never a clickable `<div>`. Each section has an accessible name (`aria-labelledby` pointing to its heading).
- Every input has a visible `<label>`. Errors are linked with `aria-describedby`, and the first invalid field receives focus.
- Touch targets are at least 44×44px (`min-h-11`).
- Violet is used only for the R monogram and the primary action. Cyan is only a status dot on dark backgrounds. See DESIGN.md, Colors.
- No eyebrow labels above headings.
- No made-up proof: no metrics, testimonials, client logos or case studies that the studio cannot back up (PRODUCT.md, Evidence on Hand).
- `suppressHydrationWarning` is allowed only on elements that browser extensions modify (`<body>`, form fields), with a comment that says so.

## Tests

- Vitest with Testing Library (jsdom). Test files sit next to the file they test as `Component.test.tsx`.
- Test behaviour that has logic: validation, state changes and generated output. Don't test static markup or copy.
- Test logic at its own level first. Pure functions in `lib/` get direct unit tests (`lib/enquiry.test.ts`). Component tests then cover only the wiring a user sees: focus moves, messages appear, the email opens.
- Query the way a user would: `getByRole` and `getByLabelText` before anything else, and `userEvent` rather than `fireEvent`.
- `npm run check:site` tests what only the built site can show: statuses, the declared language, redirects, links and metadata. It serves the build in `.next`, and a second build with `SHOW_UNAPPROVED_LANGUAGES` on, each on a free port, and stops them afterwards. Add a check as `site-check/<topic>.check.ts`: `describe.each(modes)` runs it for both, and `open()` in [site-check/site.ts](site-check/site.ts) requests a page. Don't check wording there.
- Visual checks are manual, using Impeccable screenshots (`.claude/skills/impeccable/scripts/impeccable shot http://localhost:3000/ --viewport 1536x695,390x844`).

## Dependencies and environment

- Keep runtime dependencies minimal: `next`, `react` and `react-dom` today. A new runtime dependency needs a stated reason in its pull request. Prefer a few lines in `lib/` over a package.
- `npm audit` must show no high or critical issues.
- Every environment variable is listed in [.env.example](.env.example) with a comment. Copy it to `.env.local` for local values.
- Only variables prefixed `NEXT_PUBLIC_` reach the browser, so they never hold secrets. No secrets in code.
