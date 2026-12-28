---
name: Ropely
description: Digital Studio. Connecting ideas with technology.
colors:
  violet: "#6e4bff"
  violet-press: "#5a38ec"
  deep-violet: "#3a2a8f"
  lavender: "#c9bdff"
  charcoal: "#111114"
  graphite: "#26262d"
  off-white: "#f5f3ee"
  white: "#ffffff"
  mist: "#a1a1aa"
  slate: "#6b6b76"
  rule-light: "#d9d5cb"
  rule-dark: "#34343c"
  field-stroke: "#4a4a55"
  signal-cyan: "#22d3ee"
  error-on-dark: "#ffb4a6"
typography:
  display:
    fontFamily: "Sora, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.5rem, min(0.5rem + 5.6vw, 10.5svh), 5.75rem)"
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Sora, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 1.3rem + 2.2vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline-close:
    fontFamily: "Sora, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 1.2rem + 2.6vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  statement:
    fontFamily: "Sora, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.625rem, 0.9rem + 2.4vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.22
    letterSpacing: "-0.025em"
  title-index:
    fontFamily: "Sora, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.625rem, 1.2rem + 1.3vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Sora, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title-small:
    fontFamily: "Sora, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  wordmark:
    fontFamily: "Sora, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  body-lede:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.0625rem, 0.95rem + 0.35vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.55
  body-large:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  ui:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1
  label-mono:
    fontFamily: "JetBrains Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.08em"
  data-mono:
    fontFamily: "JetBrains Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
    fontFeature: "\"tnum\""
rounded:
  xs: "4px"
  s: "6px"
  m: "12px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "48px"
  gutter-mobile: "20px"
  gutter-tablet: "32px"
  gutter-desktop: "48px"
  container: "1240px"
  section: "clamp(80px, 10vw, 144px)"
components:
  button-primary:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.white}"
    typography: "{typography.ui}"
    rounded: "{rounded.s}"
    padding: "0 28px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.violet-press}"
    textColor: "{colors.white}"
  text-link:
    textColor: "{colors.charcoal}"
    height: "44px"
  nav-link:
    textColor: "{colors.charcoal}"
    typography: "{typography.ui}"
    height: "44px"
  switch-option:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.mist}"
    rounded: "{rounded.xs}"
    padding: "0 18px"
    height: "44px"
  switch-option-active:
    backgroundColor: "{colors.off-white}"
    textColor: "{colors.charcoal}"
  order-ticket:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.off-white}"
    typography: "{typography.data-mono}"
    rounded: "{rounded.m}"
    padding: "20px 24px 24px"
  input-field:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.off-white}"
    typography: "{typography.body}"
    rounded: "{rounded.s}"
    padding: "14px 16px"
    height: "52px"
  chip:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.off-white}"
    rounded: "{rounded.s}"
    padding: "0 16px"
    height: "44px"
  chip-selected:
    backgroundColor: "{colors.off-white}"
    textColor: "{colors.charcoal}"
---

# Design System: Ropely

> **Single source of truth for the Ropely marketing website.** Read this before designing or changing any user-facing page. The supplied 24-page Ropely Brand Book is the authority for brand identity. This file translates it into practical frontend decisions.
>
> The frontmatter and the eight canonical sections below record the system as shipped on the homepage (`app/[language]/page.tsx`, `components/sections/*`, `components/*`, `content/*`, `app/globals.css`). The brand brief that preceded the build is kept in full after them. Where the build deliberately departs from the brief, the build is recorded and the reason noted.

## Overview

**Creative North Star: "The Connected R"**

The approved R monogram is the page's architecture, not its logo badge. On the homepage a vast violet R is drawn whole down to its flat base, fills the right side of the hero from under the nav and bleeds off the right edge. Everything else is quiet: an off-white ground, charcoal type, hairline rules instead of cards, one charcoal band for the software demonstration and a charcoal close where the R returns behind the enquiry form.

**Register:** Brand / marketing website. The visual experience is part of the product. **Creative direction:** Premium European digital studio; restrained, editorial, precise, contemporary. The site should feel considered and confident rather than loud or “futuristic”. Density is low: big, tight Sora display type, generous section padding, a 12-column grid used for asymmetric heads and index rows, and long text held to 28–46ch measures.

Use: strong typographic hierarchy and deliberate line breaks; generous negative space, clear alignment and a disciplined grid; a small number of purposeful violet moments; real project imagery, authentic interface captures and bespoke diagrams; subtle rules, borders and small mono labels when they aid structure; distinct page compositions that still share the same system.

**Key Characteristics:**
- One violet: the R and the primary action. Nothing else on the page is violet.
- Rules, not cards. Lists are indexes divided by 1px hairlines; the only filled containers are the order ticket, because it depicts a real object, and the pricing cards.
- Sora display set big and tight (negative tracking, 1.03–1.15 line height), Instrument Sans for everything you read and press.
- Mono is for data only: the workflow demo's labels, tally and ticket.
- Light ground with two charcoal bands (software demo, contact close plus footer).
- Motion has one verb, join: pieces arrive along the R's diagonal, strands draw as they are read, and the hero R joins once on load. State changes take 200ms.

## Colors

Two neutral foundations, one signature violet used sparingly, and a lavender that carries accent duty on dark. Use exact values. Violet is a signature accent, not a page background default.

### Primary
- **Ropely Violet** (`violet`): logo, primary CTA, one key highlight. On the homepage that means the R monogram (hero, nav lockup, contact close, footer, favicon) and the filled primary button. Nothing else.
- **Violet Press** (`violet-press`): the primary button's hover fill. A state of violet, never a second accent.

### Secondary
- **Lavender** (`lavender`): secondary accent and readable accent text on dark. In the build: the automatic workflow nodes and connected strand, the unknown values flagged on the paper-slip ticket, focus rings and input caret on dark sections, and text selection on light.
- **Deep Violet** (`deep-violet`): violet text on light surfaces. Not used on the site at present: link hovers draw a strand instead of changing colour.

### Tertiary
- **Signal Cyan** (`signal-cyan`): tiny data/status signal on dark only. In the build: the single "current" dot in the order ticket's status list.

### Neutral
- **Off-white** (`off-white`): light foundation, text on dark. Page background, text in charcoal bands, the selected switch option and selected chip.
- **Charcoal** (`charcoal`): dark foundation, text on light. Body text, the software band, contact and footer, the hero outcomes rule and the process strand.
- **Graphite** (`graphite`): dark cards and panels. Used for the order ticket and form fields on charcoal, and as the hero lede colour on off-white.
- **Mist** (`mist`): secondary text on dark: ledes, hints, ticket labels, manual workflow nodes.
- **Slate** (`slate`): secondary text on light: section ledes, service detail, principle descriptions, the muted part of the audience statement.
- **Rule Light** (`rule-light`): the hairline on off-white (FAQ and the principles row), and the fill of the first pricing card.
- **Rule Dark** (`rule-dark`): the hairline on charcoal. Workflow top and result rules, switch outline, footer top border.
- **Field Stroke** (`field-stroke`): 1px stroke on dark inputs and chips, and the dashed ticket divider. Lighter than Rule Dark so controls read as controls.
- **White** (`white`): label text on the violet button only (and selection text on dark).
- **Error on Dark** (`error-on-dark`): enquiry form error messages on charcoal, and nothing else. Invalid inputs take a slightly stronger stroke (#ff9b8a). Functional, not a brand colour; never used for content or demo states.

### Named Rules
**The One Violet Rule.** Violet is the R and the primary action. If a third thing on a screen is violet, one of them is wrong. Violet should be visually rare: logo, main action and a few meaningful emphasis points.

**The Departures Rule.** The brief allowed Deep Violet for violet text on light surfaces. The homepage does not use it for accent text: emphasis in the audience statement is charcoal against slate, and violet is reserved for the R and the primary action.

**Colour behaviour (from the brief, still binding).** Keep most surfaces Charcoal or Off-white; use Graphite for a limited number of dark panels. Use Lavender rather than Violet for small accent text on Graphite. Never use Violet text on Graphite. Never use Cyan on Off-white. Violet on Charcoal is for the logo and large display elements only, not small text. Do not place Violet on Violet. Recheck contrast for actual font size, opacity, hover and focus states. Target WCAG 2.2 AA for text and controls.

## Typography

**Display Font:** Sora 600/700 (with Helvetica Neue, Arial, sans-serif)
**Body Font:** Instrument Sans 400/500/600 (with Helvetica Neue, Arial, sans-serif)
**Label/Mono Font:** JetBrains Mono 500 (with ui-monospace, SFMono-Regular, Menlo, monospace)
**Cyrillic (Macedonian pages only):** Geologica 600/700 for display, Manrope 400/500/600 for body; JetBrains Mono has its own Cyrillic

The first three load through `next/font/google` with latin and latin-ext subsets and `display: swap`. Do not silently substitute a trendy display font. If a font cannot load, use a neutral sans-serif fallback and preserve line-height and measure.

Sora and Instrument Sans have no Cyrillic. Geologica and Manrope therefore supply Cyrillic letters and nothing else: on Macedonian pages, Latin words such as "Ropely", figures and punctuation stay in Sora and Instrument Sans. The two files in `assets/fonts` hold only Cyrillic, are offered only on Macedonian pages and are never preloaded. On other pages, "Македонски" in the language switcher uses the system font, so set it in the body font, never in mono: JetBrains Mono would download its Cyrillic file.

**Character:** Sora is geometric and assertive, set tight so headlines read as shapes beside the R; Instrument Sans is plain and warm, so the copy reads like a person talking. Mono appears only where something is data.

### Hierarchy
- **Display** (700, `display` clamp 40–92px, 1.03, -0.035em, max 13ch): the hero headline only. Its words deliberately cross into the R's strokes (see The One Crossing Rule); charcoal on violet holds 3.7:1 at this size.
- **Headline** (700, `headline` clamp 32–52px, 1.1, -0.03em, max 16ch): section h2s.
- **Headline Close** (700, `headline-close` clamp 32–56px, 1.08, -0.03em, max 14ch): the contact section's closing line.
- **Statement** (600, `statement` clamp 26–48px, 1.22, -0.025em, max 30ch): the audience sentence. Slate, with the audiences in charcoal.
- **Title Index** (700, `title-index` clamp 26–36px, 1.15): the smallest size of the service names, which run to 48px.
- **Title** (700, 24px, 1.25): process stage names.
- **Title Small** (600, 19px, 1.4): Sora at reading size: service outcomes, hero outcome lines (15px, 16px from 900px, line height 1.3), the workflow caption (20px, 1.33).
- **Body Lede** (400, `body-lede` clamp 17–20px, 1.55, max 34em): the hero lede.
- **Body Large** (400, 18px, 1.55, 36–46ch): section ledes.
- **Body** (400, 16px, 1.5): running text, service detail (44ch), stage bodies (34ch).
- **UI** (500–600, 15–17px): nav (15px/500), buttons and text links (17px/600), switch options and chips (15px).
- **Label Mono** (500, 12px, 0.08em, uppercase): data labels in the demo only ("Example workflow", "Steps done by hand", "Sample", ticket field names).
- **Data Mono** (500, 14px, 1.5, tabular figures): the order ticket.

The brief's static table (Display 64px, H1 48px, H2 32px, H3 24px, Body large 18px, Body 16px, Caption 13px, Label 12px) was the starting point; the build replaced the top end with fluid clamps that reach 92px (5.75rem) for the hero, because the headline has to hold its own beside a viewport-high R. Use fluid scaling for smaller screens. Keep body text comfortably readable. Headings may use slightly tight tracking, but never compress letterforms or make German compound words awkward.

### Named Rules
**The Mono Is Data Rule.** JetBrains Mono appears only on things that are data: the demo's labels, tally and ticket. It is never a section label, eyebrow or decoration.

**The No Eyebrow Rule.** Headings stand alone; nothing small and uppercase sits above them. The brief's hero eyebrow (DIGITAL STUDIO · WIESBADEN, GERMANY) was dropped because kickers above headings are a generic template move; the location moved into the hero lede ("Ropely is a digital studio in Wiesbaden").

**The Balanced Break Rule.** h1–h3 use `text-wrap: balance`, paragraphs `text-wrap: pretty`, and every heading carries a ch-based max width. Use `&nbsp;` to keep the last two words of a headline together.

## Layout

A centred container of 1240px plus gutters, with responsive gutters of 20px (mobile), 32px (from 720px) and 48px (from 1100px). The nav is 64px tall, 80px from 720px. Section padding is fluid, typically `clamp(80px, 10vw, 144px)` per block edge, with the audience and process sections tuned slightly (up to 160px).

From 900px, section heads use a 12-column grid with 24px column gap, aligned to the baseline end: headline across columns 1–7, lede in 9–12 (8–12 in the software band). The services step down a strand and the website packages stand side by side, the recommended one higher (see Components). The process strand runs as four equal columns on desktop and a vertical line with knots on mobile. The workflow strand switches from a vertical list to one column per step at 900px (`lg`). The contact block splits 1–5 (head) and 7–12 (form) at 1024px (`desk`).

Spacing runs on an 8px rhythm (8, 16, 24, 32, 48, 64, 96px) with 4px half-steps where optical tuning needed them (12, 20, 28, 36px). Keep long-form text around 60–70 characters per line; most marketing text in the build is shorter (28–46ch). Prefer open layouts and typographic sections over nested cards. Cards are for genuinely grouped content, not as a default wrapper for every paragraph. Desktop and mobile layouts should feel designed, not merely compressed.

### The R-as-architecture hero
- Styling is Tailwind CSS v4: brand tokens live in `@theme` in `app/globals.css` (`bg-violet`, `text-mist`, `font-display` ...), and the hero geometry lives in the `hero-geometry` utility there.
- The hero is at least `max(100svh, 620px)` tall and must show headline, lede, both actions and the outcome row in the first screen on laptops (checked at 1920x960, 1536x695, 1280x620, 1100x700).
- From 1024px the R's height is the hero height minus the nav and a 32px bottom margin (capped at 1000px). It is anchored bottom-right at `right: -3vw`, so it bleeds off the right edge and is never cut by the bottom of the screen. It no longer overhangs into the services section.
- The copy block is vertically centred in the space left of the R. Lede, actions and outcomes are held to `--copy-w` (the room left of the R minus 48px); only the headline may cross the R.
- The headline is sized by both width and height: `clamp(2.5rem, min(0.5rem + 5.6vw, 10.5svh), 5.75rem)`.
- Three outcome lines (More customers / Less admin / Room to grow) sit on a 1px charcoal hairline at the bottom left of the hero, one row (max 560px wide on desktop) that wraps onto a second line in longer languages, stacking to one column below 384px (`max-xs`).
- Below 1024px the R sits top-right so that only the first headline line meets it: 360px tall, 80px off the right edge, copy starting 340px down; 432px tall and 420px down from 720px; 252px tall and 240px down below 384px.
- The R returns in the contact close (35rem, anchored bottom-left, cropped) from 1024px (`desk`), and is hidden below that.

### Named Rules
**The One Crossing Rule.** Only display type crosses the R, and it does so on purpose: the hero headline's words run into the R's strokes. Anything smaller than the headline stays on the off-white.

## Elevation & Depth

Flat. There are no shadows anywhere in the build. Depth comes from tonal bands (off-white to charcoal and back), hairline rules and one tonal step from charcoal to graphite for the ticket and form fields. Borders should be subtle and functional. Shadows should be rare and low contrast; on this site, none have been needed.

### Named Rules
**The Flat By Default Rule.** No box-shadow, glow or blur. If something needs to stand forward, give it a tonal step (charcoal to graphite) or a rule.

## Shapes

Restrained corners: 6px on buttons, inputs, chips, the switch frame and the skip link; 12px on the order ticket; none on the pricing cards; 4px on the switch's inner options so they nest inside the 6px frame. Knots and nodes are full circles (16px process knots with a 2px stroke, 14px workflow nodes, 8px status dots). The brief's 16px radius has not been needed. Structure is drawn with 1px hairlines; the process strand and workflow connectors are 2px lines, dashed (5px on, 6px off) when work is passed by hand and continuous when the tool carries it.

The R monogram is the system's one expressive silhouette: three flat-filled strokes (bowl, diagonal, stem) in a 268×290 viewBox. Never add an arbitrary slash or cut that changes the approved silhouette.

## Components

### Buttons
Solid and calm; one per view.
- **Shape:** gently curved (6px), 56px tall, 28px side padding, 12px gap to a 18px stroked arrow. A label wider than its place wraps to a second line and the button grows; it is never cut off.
- **Primary:** violet fill, white label, Instrument Sans 600 at 17px. Used for "Tell us about your project" and "Send enquiry", on both light and dark grounds.
- **Hover / Focus:** Violet Press slides across from the bottom left behind an edge at the R's angle (450ms ease-out-expo) and the arrow nudges 3px right; active presses down 1px; disabled drops to 60% opacity. Focus is the global 2px ring (violet on light, lavender on dark) at 3px offset.
- **Text link (secondary action):** charcoal text, 17px/600, 2px underline at 6px offset, 44px minimum target; on hover the underline is redrawn from the left. Pairs with the primary button with a 32px gap.

### Chips
- **Style:** used only as the enquiry form's "What do you need?" checkboxes. Transparent on charcoal, 1px Field Stroke border, off-white 15px/500 text, 6px radius, 44px tall.
- **State:** hover lifts the border to Mist; checked fills off-white with charcoal text; keyboard focus draws a 2px lavender ring at 2px offset. The native checkbox stays in place, invisible, over the chip.

### Cards / Containers
Apart from pricing there are no cards. Grouped content is divided by rules (see Service index row, Principles). The filled containers are the order ticket and the pricing cards (both below).

### Inputs / Fields
- **Style:** graphite fill, 1px Field Stroke border, 6px radius, 52px minimum height (textarea 140px, vertical resize), 14px 16px padding, off-white 16px text, lavender caret. Labels sit above, always visible, off-white 15px/600; "(optional)" in Mist at 400.
- **Focus:** border and a 2px outline both turn lavender. Hover lifts the border to Mist.
- **Error:** invalid fields take a #ff9b8a stroke; the message sits below in Error on Dark at 15px and is linked with `aria-describedby`. On submit, focus moves to the first invalid field. Errors explain how to fix the problem.
- **Submit row:** primary button plus a Mist hint (max 44ch) that is also the `role="status"` region.

### Navigation
In place over the page's opening, full width with gutter padding, 64/80px tall. Left: the nav lockup (26px R plus "ropely" in Sora 700 24px, -0.03em). From 900px four in-page links (Instrument Sans 500, 15px, 32px apart, a 2px strand drawn under the link from the left on hover), then "Start a project" as an underlined 600-weight link, then the language switcher. All targets are at least 44px tall.

Once scrolled past, the header is off screen. Scrolling up brings it back as an off-white bar with a Rule Light hairline; scrolling down sends it away (300ms). Keyboard focus inside it always shows it.

Below 900px a "Menu" button sits after "Start a project" (below 360px that link is only in the menu) and opens a full-screen charcoal `<dialog>`: the sections in Sora 700 30px on Rule Dark hairlines, the R cropped at the bottom right, and "Close" where "Menu" was. Escape closes it, and so does following a link.

### Language switcher
Moves the visitor to the same page and section in another site language. It lists only the published languages, each under its own name in the order Deutsch, English, Македонски, Srpski, as real links marked with their language. No flags, ever, and no detection.
- **Header, from 900px:** the current code ("DE") in Instrument Sans 500 at 15px with a 10px chevron, last in the row. It opens a panel under it: Off-white with a 1px Rule Light border and dividers, 6px radius, no shadow, one language per 44px line.
- **Phone menu, below 900px:** the same links side by side on Charcoal under the sections, 16px, 20px apart, wrapping when they need to. The menu scrolls rather than let the R run under them.
- **Current language:** weight 600 and a 2px underline, plus `aria-current`; never colour alone. Hover draws the same underline on the others.
- **Keyboard:** Enter or Space opens and closes the panel and Tab moves through it. Escape closes it and returns focus to the code. It also closes when focus or a click goes elsewhere. The chevron turns in 200ms, or at once with reduced motion.
- The code and names are never in mono or violet. "Македонски" uses the system font on pages without the Cyrillic fonts.

### Services strand
The five services hang on one strand. Each starts at a 16px knot; the 2px strand runs down beside its words, then steps right along the R's diagonal (255 across, 230 down) to the next knot: 80px across from 900px, 40px from 720px, 12px on phones. Name at up to 48px, outcome in Title Small (max 34ch) and detail in Slate body (max 44ch) beside it. The strand never crosses text.

### Pricing cards
Three website packages side by side from 900px, stacked below that. Each package is two pieces, so nobody reads the monthly price as part of the purchase:
- **The build (filled card):** the name (Title), the one-time price in Sora 700 at 56 to 76px, -0.05em, what it includes and a full-width button. Its top left corner is cut at the R's angle. Fills: Rule Light, Charcoal, Graphite.
- **The care (unfilled panel, 12px below):** a 1px border on the off-white ground, headed as optional, with the monthly price in Sora 700 at 28px, how it is booked and cancelled, and what it covers. The panels start on one line across the packages.
- **Recommended package:** Firmenwebsite is the Charcoal card. From 900px it stands 64px taller than its neighbours, and it carries a Lavender label ("Beliebteste Wahl"), the only violet button and a Charcoal border around its care. The other two buttons are outlined and fill on hover.
- **Lists:** each line starts with a 12px strand, 2px thick.
- **Secondary text:** Graphite on Rule Light, where Slate would be too faint; Mist on the dark cards; Slate on off-white.
- **Hover:** from 900px a package rises 4px (300ms); with reduced motion it stays still. No shadow.
- **Around it:** three short texts under Charcoal hairlines (included with every website, optional care, ownership), then the price notes. Custom software follows with a text link, because it has no price list.
- **Prices:** the digits of every published price add up to 8 (`content/pricing.ts`, checked in `lib/price.test.ts`). Never show a calculated total, such as a first-year sum, that breaks this.

### Seams
A light section meets a charcoal band at a stepped edge cut at the R's angle (`seam` with `seam-left` or `seam-right`, 40 to 120px deep). The cut travels across as the band arrives. The way out of the software band stays straight.

### Pointer
On the landing page, for a mouse only. Three states, one at a time:
- **At rest:** the Ropely arrow and nothing else: charcoal with an off-white edge, its tail cut to echo the R. It is a real CSS cursor, so it never lags behind the hand.
- **While the page scrolls:** the orbit, a 42px hairline ring around the arrow. Its line and bead travel once around it, from the top of the page to the end, and it leaves 900ms after the last scroll.
- **Over anything a click acts on:** the note. The orbit's bead becomes a 26px badge at the arrow's tail, clear of the words: an arrow for links and buttons, a plus for something that opens or can be selected, a minus once it is. It shrinks to 22px while pressed.
- **Colour:** charcoal on light, lavender on dark. Never violet.
- **Steps aside:** text fields keep the normal text cursor with nothing beside it. The orbit and note are also absent on touch, for keyboard users and while text is being selected. Visitors who ask for more contrast keep their own cursor. With reduced motion there is no orbit, and the note appears in place at once.
- **Decorative:** it never carries information that isn't also on the page, and hover and focus states work without it.

### Not-found page
The hero's composition on the 404: the R joins once, the headline says the page isn't connected, and two links lead back.

### Process strand
One connected strand: a 2px charcoal line with a 16px knot per stage (off-white fill, charcoal 2px stroke; the final knot filled charcoal). Vertical on mobile (line at the left, 40px indent), horizontal across four columns on desktop with knots on the line above each stage. Followed by a three-column principles list on a Rule Light hairline (600 term, Slate description).

### Workflow switch (signature)
The page's signature interaction, on the charcoal band. A figure with a Sora caption and a Label Mono "Example workflow" note; a segmented switch ("Today" / "With your own tool"): 1px Rule Dark frame, 6px radius, 4px inset, options in Mist 15px/600 with 44px height, the pressed option filled off-white with charcoal text (`aria-pressed`). Switching redraws the strand: manual steps are hollow Mist nodes joined by a dashed Mist line; automatic steps are lavender nodes joined by a continuous lavender line. Steps enter with a 70ms stagger. A tally ("Steps done by hand", Sora 700 32px tabular value, "of n" in mono) is announced politely.

The tally is the largest figure on the page (112 to 272px, Sora). From 900px wide and 608px tall, the figure stays on screen while the visitor scrolls: the manual steps are struck through and joined to the strand one by one, the tally counts from 6 to 0, then the tool's flow replaces them. The switch and the ticket change with the first step that goes, because from there on the tool is doing the work. The scroll itself is never slowed or taken over, and a press of the switch always wins and moves the page to the matching point. In the finished flow a small dot carries an order along the strand, end to end, every four seconds. On smaller screens and with reduced motion, the switch alone changes it. Screen readers hear the tally after a press, not while scrolling.

### Order ticket
The tool's own output, set in mono because it is data. Graphite panel, 12px radius, Data Mono off-white text with tabular figures; a header row (order number left, "Sample" label right) over a 1px dashed Field Stroke divider; a definition list with 9ch mono labels in Mist. Unknown values on the paper-slip version ("Unknown. Call the guest back.", "Ask the kitchen.") are set in Lavender, not an error colour. The built version's status list uses 8px dots (done: filled Mist; current: Signal Cyan; pending: hollow Mist, "Ready: guest gets a text"). Always labelled as sample data.

### Product card
Ropely's own products sit at the end of the software band, under a Rule Dark hairline and an h3 ("Our own products"), as a list driven by `content/products.ts`. Each product is one bordered row (1px Rule Dark, 12px radius, border lifts to Mist on hover): the product's own logo at 40px beside its name (Sora 700, 24px), a Mist pitch (max 36ch) and a text link whose `::after` covers the whole card, so the card is a single target; the link's underline turns Lavender, not violet, on dark. The right side (7 of 12 columns from 900px, below the text on smaller screens) is a Graphite panel holding a real screen capture. A product's logo keeps its own colours; it is the product's identity, not a Ropely accent.

### Screen capture
`components/ui/ScreenCapture.tsx`: an authentic product screenshot through `next/image`, full width of its column, 12px radius, 1px hairline (Rule Light on off-white, Rule Dark on charcoal). No device chrome, no shadow, no tilt. Phone captures are held to 22.5rem wide, with a close-up of the same screen beside them from 720px. A desktop screen too dense to read at column width is cut to the part the step is about (`crop-*.png`): real pixels only, never retouched. Below 720px the staff board shows its first two columns at 4:5 instead of shrinking whole. Every page that shows captures says once, in a caption, that they show sample data.

### Product page
`/products/<slug>`: the site header and footer, then an intro (product lockup, h1 at up to 76px, lede and actions on the 12-column split, a full-width capture with its sample-data caption, and a three-column roles list on a Rule Light hairline), then the flow: the process strand turned vertical at every width, one knot per step, with the step text in columns 1–4 and its captures in 5–12. A desktop capture and its phone version share a row 3:1; two desktop captures share it 1:1. The page closes on a charcoal band with one violet button. Header links point to `/#section`, so they work from any page.

### Footer lockup
Charcoal footer continuing the contact close, separated by a Rule Dark top border, 40px block padding, Mist 15px text. Left: a horizontal lockup (24px violet R plus "ropely" wordmark in off-white, announced as one image named "Ropely") beside the tagline. Right (from 720px, right-aligned): descriptor and location, then the copyright line.

### Motion
- **The R join:** on load the hero R's three strokes start slightly apart along their own axes and join once (1100ms, ease-out-expo `cubic-bezier(0.16, 1, 0.3, 1)`; diagonal first, bowl +120ms, stem +200ms). It never repeats.
- **Step-in:** workflow steps and the ticket enter from 25% opacity and 6px down over 600ms ease-out-expo, steps staggered by 70ms.
- **State transitions:** 200ms ease-out-expo for colour, background, border and the button arrow.
- **Scroll motion:** CSS scroll timelines only, no library and no scroll listener for styling. `join-in` brings a piece in from up-left along the R's diagonal (56px across and 51px down, about 20px on phones) and `join-from-below` from the other end, so a heading and its lede meet. `uncover` reveals a capture behind an edge at the R's angle. `strand`, `draw-down` and `knot` draw the strands and fill their knots. `ink-in` turns the audience statement's emphasis from slate to charcoal in reading order. Text is settled by the time it reaches the lower third of the screen.
- **Text links:** on hover the underline leaves to the right and is drawn again from the left at twice the weight (500ms); arrows move 3px as in buttons.
- **At rest:** the page is still, except for the order travelling along the finished workflow strand. This is a decision: the scroll and the visitor move things.
- **Pointer:** the orbit follows the scroll and the note follows the target, with a short spring (see Components › Pointer). Nothing runs while the mouse and the page are still.
- **Page change:** the Plate Vista capture grows from its card on the home page into the product page's opening (600ms) and back; the words it passes over appear once it has gone by (400ms after 300ms).
- **Without scroll timelines** (an older browser), everything is simply in place, finished.
- **Reduced motion:** `prefers-reduced-motion: reduce` removes all of the above, the R join, the step and ticket entrances, the travelling dot, the pinned workflow and smooth scrolling. State colour changes remain.

### Named Rules
**The Join Once Rule.** The R joins once wherever it appears large, along its own strokes (the nav lockup joins again when its link is hovered): on load in the hero, and with the scroll as the contact section arrives. As the hero leaves the screen its strokes part again along the same lines, so scrolling back joins them. It never loops, never follows the cursor and never moves as decoration.

## Do's and Don'ts

### Do:
- **Do** let the R act as architecture: crop it big, let it bleed off an edge, and let only display type cross it.
- **Do** keep violet to the R and the primary action; use Lavender for accents on dark.
- **Do** divide content with 1px hairlines (Rule Light on off-white, Rule Dark on charcoal) instead of wrapping it in cards.
- **Do** set display type in Sora 700 with negative tracking (-0.02em to -0.035em) and a ch-based max width.
- **Do** reserve JetBrains Mono for data and label every sample as sample.
- **Do** use 200ms ease-out-expo for state changes and honour `prefers-reduced-motion`.
- **Do** keep every interactive target at least 44px tall and keep the visible focus ring (violet on light, lavender on dark).

### Don't:
- **Don't** put an eyebrow or kicker above a heading; put context in the lede.
- **Don't** use violet or Deep Violet for accent text on the homepage, or Violet text on Graphite, or Cyan on Off-white.
- **Don't** build generic SaaS template layouts or repeated three-card feature grids on every section.
- **Don't** use giant gradient blobs, neon glows and glassmorphism, or any box-shadow.
- **Don't** add decorative floating UI panels with no product meaning, random abstract 3D shapes, fake dashboards or AI-generated stock imagery.
- **Don't** use over-rounded cards, excessive shadows and unnecessary pills.
- **Don't** set long walls of centered copy.
- **Don't** use scroll-jacking, cursor gimmicks and animation that delays comprehension. The landing page's pointer (see Components › Pointer) is the one approved exception: don't add trails, halos or other cursor effects to it.
- **Don't** stretch, rotate, outline, redraw, recolour, add gradients, glow or shadow to the R.

---

# Brand Brief

The sections below are the original brand brief, kept as written. Visual tokens and rules that the build has superseded live in the sections above; annotations mark where the homepage departs.

## Brand at a glance

- **Name:** Ropely
- **Descriptor:** Digital Studio
- **Tagline:** Connecting ideas with technology.
- **German tagline:** Ideen mit Technologie verbinden.
- **Service line:** Design. Develop. Grow.
- **Location:** Wiesbaden, Germany
- **Positioning:** A digital studio for ambitious small and mid-sized businesses, startups and hospitality brands in Germany and Europe.
- **Offer:** Websites, online shops, custom software, SaaS, restaurant digital solutions and business automation.
- **Promise:** More customers, less manual work and technology that can grow with the business.

### Brand idea

Ropely is an invented name inspired by a rope: one continuous strand made stronger through connection. The brand philosophy is to connect business ideas with strategy, design and engineering in one joined-up process. Do not claim that “Ropely” has a literal dictionary meaning.

### Positioning sentence

Ropely connects business ideas with the right technology. We design and build websites, online shops and custom software that help businesses win customers, simplify operations and grow revenue.

## Audience and commercial context

Design for:
1. **SMBs and local businesses** that need a credible digital presence and more qualified enquiries.
2. **Startups and founders** who need a capable partner to turn an idea into a usable product.
3. **Restaurants and hospitality brands** that want more direct orders and smoother operations.
4. **Growing companies** that need to reduce repetitive admin and improve internal processes.

The primary market is Germany. Use clear, idiomatic English by default in this design specification, but build the website with German-first localisation in mind. German copy must be natural, not literal machine translation. Keep legal and commercial claims factual and reviewable.

## Brand principles

- **Business first:** Start with the client's goal and show how the work supports it.
- **One connected team:** Strategy, design and engineering stay connected from discovery through launch.
- **Built to last:** Prioritise performance, accessibility, security, maintainability and sensible scalability.
- **Clear communication:** Explain technical choices in plain language.
- **Evidence over hype:** Use real project evidence. Never fabricate metrics, testimonials, client logos or case studies.

## Logo rules

**Signature visual device:** The selected Connected R monogram from `assets/logo/ropely-logo-concept-01-selected.png`. Use the approved silhouette as a brand anchor, section marker or oversized crop. Do not revert to earlier symbol drafts or invent a different R during page implementation.

### Approved creative direction — Concept 01: The Connected R

The selected direction is the **first modern logo concept** supplied by the user: a bold, custom violet R monogram above a lowercase `ropely` wordmark, centered as a compact vertical lockup on a warm off-white field.

The source visual reference is: `assets/logo/ropely-logo-concept-01-selected.png`

This reference supersedes the earlier horizontal/live-text logo mockups as the preferred creative direction.

**What the mark should communicate**
- A distinctive, contemporary letter R.
- Connection and continuity, reflecting Ropely's idea of joining business ideas with technology.
- Confident geometry with smooth, deliberate curves and crisp negative space.
- A memorable standalone icon that works at small sizes.

**Selected lockup**
- Symbol centered above the lowercase wordmark `ropely`.
- Symbol and wordmark optically centered, with intentional breathing room.
- Violet symbol: `#6E4BFF` (flat colour).
- Wordmark: Charcoal `#111114`.
- Background: Off-white `#F5F3EE`.
- Keep the composition minimal. No tagline inside the primary logo lockup.

**Required refinement before production**
The generated reference is a concept image, not final vector artwork. Rebuild the symbol as clean, editable vector paths. Refine the `ropely` wordmark with Sora or a carefully customized geometric sans-serif; adjust letter spacing and individual forms optically. Check the R's counters, cut/connection, balance and legibility at 16px, 24px, 32px and large display sizes. Do not trace image pixels or treat AI-generated lettering as final typography.

**Logo family to create from the approved master**
1. Primary stacked logo: violet symbol above charcoal wordmark on Off-white.
2. Reversed stacked logo: violet symbol above Off-white wordmark on Charcoal.
3. Horizontal lockup: symbol left, wordmark right, only where layout requires it.
4. Symbol-only: favicon, app icon, avatar and small brand stamp.
5. One-colour light and dark versions for constrained print use.

- Clear space: at least half the symbol width on every side.
- Full logo minimum: 96px digital / 25mm print.
- Symbol minimum: 16px / 6mm; use simplified favicon artwork below 32px.
- Never stretch, rotate, outline, redraw, recolour, add gradients, glow or shadow.
- Never add an arbitrary slash or cut that changes the approved silhouette.
- Do not place the violet symbol on violet or Graphite.
- On busy imagery, use a quiet area or a controlled background rather than a glow.

**Asset status**
The earlier exploratory SVG drafts are not in the repository, and no final approved vector master exists yet. Treat the selected PNG as a visual reference only. The next design iteration must create production-ready SVG paths and export all logo family variants from one approved master.

> **Build note (interim mark).** The homepage's `components/ui/Monogram.tsx` and `app/icon.svg` use an interim three-path trace of the approved concept so the page could ship. It is not the production master. The logo master must still be produced; when it exists, replace the paths in `Monogram.tsx` (keeping the bowl / diagonal / stem split that the join animation depends on) and regenerate the favicon from it. The nav and footer use horizontal lockups (symbol left, live Sora wordmark right) because the layout requires it.

## Brand voice and copy

**Voice:** Confident but approachable. Professional, not corporate. Expert, but easy to understand. Modern and results-focused. Clear, direct and human.

Prefer:
- “We build websites, shops and software that bring you more customers and less admin.”
- “One team, from first conversation to launch.”
- “Tell us what slows your business down. We’ll show you what to build.”
- “A clear plan, a realistic timeline and one person who knows your project.”

Avoid:
- “Best-in-class”, “cutting-edge”, “world-class”, “synergy”, “leverage”, “disruptive”, “10x”, “blazing-fast”.
- Unsupported claims such as “guaranteed growth”, “number one” or “industry-leading”.
- Technical jargon in top-level marketing copy.
- Empty phrases such as “innovative solutions tailored to your needs”.

### Messaging hierarchy

1. **Brand tagline:** Connecting ideas with technology.
2. **Service line:** Design. Develop. Grow.
3. **Business value:** More customers. Less admin. Room to grow.
4. **Service descriptions:** Describe outcomes first, deliverables second, technology last.

### Service outcome language

- Websites: Turn more of the right visitors into enquiries.
- E-commerce: Give customers a simple way to buy from you, any time.
- Custom software: Replace awkward workarounds with tools built around your process.
- Restaurant solutions: Make direct ordering easier for guests and smoother for teams.
- Automation: Reduce repetitive admin and manual hand-offs.

## Website information architecture

Build a coherent multi-page marketing site:

- `/` — Home: positioning, outcomes, services, proof, process, CTA.
- `/services` — Service overview.
- `/services/websites` — Websites and landing pages.
- `/services/ecommerce` — E-commerce.
- `/services/custom-software` — Custom software and SaaS.
- `/solutions/restaurants` — Restaurant digital solutions.
- `/solutions/automation` — Business automation.
- `/work` — Portfolio / case studies.
- `/about` — Studio, approach and founder/team.
- `/contact` — Project enquiry.
- `/legal/imprint` and `/legal/privacy` — German legal pages, with content reviewed for actual business details and tracking setup.

Do not create thin pages just to fill navigation. If there is not enough distinct content for a page, keep it as a section until the offer is validated.

## Homepage narrative

The homepage should answer, in order:

1. What does Ropely do?
2. Who does it help?
3. What business outcome can it create?
4. Why should a visitor trust Ropely?
5. How does working together happen?
6. What is the next step?

Suggested hero copy:

**Eyebrow:** DIGITAL STUDIO · WIESBADEN, GERMANY

**Headline:** Digital solutions that move your business forward.

**Supporting copy:** We design and build websites, online shops and custom software that help you win customers and spend less time on manual work.

**Primary CTA:** Tell us about your project

**Secondary CTA:** Explore our work

Use “Connecting ideas with technology.” as the brand signature elsewhere in the hero or page, not necessarily as a second competing headline.

> **Build note (as shipped).** No eyebrow: kickers above headings are banned (see The No Eyebrow Rule), so "digital studio in Wiesbaden" moved into the lede. Headline: "Websites, shops and the software behind them." Secondary CTA: "See what we build", pointing at the services index, because no work or case studies exist yet. Trust is earned through the clear offer, the workflow demonstration and the process, not invented proof. The tagline lives in the footer.

## Interaction and motion

- Motion should clarify state, hierarchy or spatial relationships.
- Prefer short, restrained transitions (roughly 160–240ms) with reduced-motion support. (Build: 200ms state transitions; see Components › Motion.)
- Use purposeful hover/focus feedback on links, buttons and cards.
- No autoplay video with sound.
- No parallax or scroll effects that interfere with reading. The scroll drives drawing and joining; it is never slowed, snapped or taken over.
- Respect `prefers-reduced-motion`.
- Ensure keyboard focus is visible and never remove native affordances without replacement.

## Accessibility, performance and implementation

- Semantic HTML first; correct heading order and landmarks.
- Keyboard-operable navigation, menus, forms and dialogs.
- Visible focus rings with sufficient contrast.
- Every input has a persistent label; errors explain how to fix the issue.
- Provide useful alt text for meaningful images; decorative images use empty alt.
- Avoid text embedded in images.
- Optimise image sizes and use modern formats where supported.
- Lazy-load below-the-fold imagery; do not lazy-load the primary hero image if it harms LCP.
- Avoid layout shift; reserve image dimensions.
- Keep dependencies lean and use the existing project stack.
- Do not introduce a new UI framework or component library without checking the project first.
- Use reusable components only where they improve consistency; do not abstract one-off layouts prematurely.
- Keep SEO titles, descriptions, Open Graph metadata and structured data accurate.

## Anti-AI-slop acceptance checklist

Before calling a page complete, verify:

- [ ] The page has one clear visual idea and a deliberate composition.
- [ ] The layout is not a generic hero + three cards + logo strip + FAQ template by reflex.
- [ ] Typography, line breaks and text measure have been intentionally tuned.
- [ ] The violet accent is selective and meaningful.
- [ ] There are no gratuitous gradients, glows, glass cards or floating decorations.
- [ ] Images are real, relevant, art-directed and correctly cropped—or omitted.
- [ ] Copy is specific, plain-language and free of invented proof.
- [ ] Desktop and mobile layouts feel designed, not merely compressed.
- [ ] Buttons and links have real destinations and interaction states.
- [ ] Accessibility, keyboard use, reduced motion and contrast are checked.
- [ ] No placeholder text, dead links, fake metrics or fake testimonials remain.
- [ ] The page has been inspected in a real browser at desktop and mobile widths.

## Working with Impeccable

Use the Impeccable skill as a design director and reviewer, not as permission to ignore this brand system.

Suggested project workflow:

1. Read this file and `PRODUCT.md` before implementation.
2. Inspect the existing app, routes, dependencies and assets before changing code.
3. Plan the page structure and content hierarchy before styling.
4. Implement the full page using the existing stack and the Ropely tokens.
5. Run the app and inspect desktop and mobile in a real browser.
6. Use `/impeccable critique <page-or-route>` to identify generic patterns, weak hierarchy and usability defects.
7. Apply the highest-impact fixes while preserving the approved brand identity and factual copy.
8. Run one final bounded visual/accessibility pass; stop when the acceptance checklist passes.

Useful commands after installing Impeccable:
- `/impeccable init` — initialise project context.
- `/impeccable shape <page>` — plan a page before implementation.
- `/impeccable critique <page>` — review the page.
- `/impeccable polish <page>` — refine details after critique.
- `/impeccable audit <page>` — run a broader quality review where available.

Do not blindly accept every suggestion from a critique. Preserve Ropely's pinned palette, type, voice, logo and positioning. Refinement should improve craft, not replace the identity.

## Source of truth and decision order

When instructions conflict, use this order:

1. The user's latest explicit request and factual project constraints.
2. The supplied Ropely Brand Book and approved master logo assets.
3. This `DESIGN.md` specification.
4. Existing product behaviour and accessibility requirements.
5. Impeccable recommendations and general design conventions.

If an important brand or product fact is missing, ask rather than inventing it.
