# Ropely: jury score

Estimate, not affiliated with Awwwards. Independent critic, from 3 pages (home, Plate Vista, 404) on 25 Dec 2026, scored on a local production build of `main` at `ebf2934`.

**The idea, as the critic read it:** Ropely is a small Wiesbaden studio that builds websites and also the operational software behind them. It says this with a giant cropped violet "R" and proves it with its own restaurant-ordering product, Plate Vista.
**Critic overall: 6.65** (0.4 Design + 0.3 Usability + 0.2 Creativity + 0.1 Content, on the critic's strict scale)
**Jury estimate: about 7.7** (critic + 1.1, measured on two recent Sites of the Day)
**Band, from the estimate:** Site of the Day range (7.2 and up). Treat this as optimistic: the offset comes from two winning sites only and is unmeasured on others. The critic's own verdict was "competent and credible, but below Site of the Day level".

| Criterion | Score | Evidence |
|---|---|---|
| Design (40%) | 7.0 | `home/d-01-hero` works as a poster; disciplined palette and type; solid buttons share one hover (`hover-recheck/05, 09, 10, 12`). Against: `home/d-02`, `d-05` and `d-06` repeat one ruled three-column layout; `products-item/d-04` leaves the right 40% empty; `404/d-01` is unbranded |
| Usability (30%) | 6.5 | Instant orientation, public prices (`home/d-05`), mobile LCP 1144 and 1520 ms. Against: no section nav on phones (`home/m-01`); no header once scrolled; page changes land mid-page (`home/d-90-a`, `-b`); the form only opens an email app (`home/d-07`); the 404 has no links |
| Creativity (20%) | 6.0 | The "Today / With your own tool" switch (`home/d-03`) and following one order through the product page are specific to the subject. Against: neither shapes the rest of the site, and the R reads as an enlarged logo |
| Content (10%) | 7.0 | Plain, specific copy and real prices. Against: no client, person or result in any frame; "In daily use" (`home/d-03`) is claimed, not shown |

| Developer | Score | Evidence |
|---|---|---|
| Semantics/SEO | 6.0 | 0 FAILs, one h1 per page. No canonical, robots.txt, sitemap or JSON-LD; home description is 172 characters |
| Animations/Transitions | 5.5 | No page transition; the new page opens mid-scroll (`home/d-90-a`); nav and text links only change colour (`hover-recheck/03, 04, 06, 08`) |
| Accessibility | 7.5 | 0 axe violations, skip link first, clear focus rings (`k-01` to `k-04`), calm under reduced motion. The 404 has nothing to focus; some contrast checks need manual review |
| WPO | 8.5 | LCP 1144 and 1520 ms throttled, CLS 0; heaviest page about 551 KB, 179 KB gzipped JS |
| Responsive | 7.0 | No overflow or small targets. No phone nav; the R runs behind the headline (`home/m-01`); product screenshots too small to read (`products-item/m-05`) |
| Markup/Meta-data | 6.0 | 0 FAILs, but no `og:image` on either page |

## Fixes, most score first

1. [Creativity, Design] `home/d-02`, `d-05`, `d-06`: services, pricing and FAQ look like the same ruled table. Use the R's diagonal and cut shapes to structure at least services, and give pricing its own composition.
2. [Creativity, Animations] `home/d-03`: "6 of 6" is a small label beside a large empty area. Set the count at display size, enlarge the slip, and make the manual steps visibly collapse on the switch.
3. [Animations, Usability] `home/d-90-a`, `-b`: the new page opens at the old scroll position and scrolls up. Reset scroll instantly on route change, then add a real transition from the Plate Vista card to the product hero.
4. [Usability, Responsive] `home/m-01`: the phone header offers only "Start a project". Add a menu, and bring the header back on scroll-up at both sizes.
5. [Usability] `home/d-07`, `m-06`: the form opens an email app. Submit in place with success and error states, and show an email address as a fallback.
6. [Design, Animations] `hover-recheck/03, 04, 06, 08, 11`: links only recolour, and FAQ rows do nothing. Redraw the underline, move the arrow on "See how Plate Vista works" as the buttons do, and turn the FAQ plus sign.
7. [Design, Usability] `404/d-01`: white default page. Use the site header, background and R, with links to home and Plate Vista.
8. [Content] No client, person or result in any frame. Add one or two real projects; if Plate Vista is in daily use, say where. If there is no client work yet, don't imply it.
9. [Design] `products-item/d-04`, `d-05`: a 280 px phone sits beside about 500 px of nothing. Enlarge it, or pair guest and staff views of the same moment.
10. [Content, Responsive] `products-item/d-03`: the guest link reads `http://127.0.0.1:4173/...`, and the QR card is for Table 7 while the guest is at Table 5. Retake it with a real address and one table throughout. Crop the floor and table screens in `products-item/d-06` and `m-05`.
11. [Design, Responsive] `home/m-01`: violet runs behind all three headline lines. Move or crop the R so only one edge touches the type.
12. [Semantics/SEO, Markup] Add `og:image`, canonicals, robots.txt, a sitemap and Organization JSON-LD; trim the home description to 160 characters. Open PR #3 covers most of this.
13. [Content, Usability] `home/d-07`: the footer shows no email, navigation or legal links. An imprint and privacy notice are normally expected in Germany. Open PR #3 adds the legal pages and footer links.

## Measured

| | Home | Plate Vista |
|---|---|---|
| Mobile LCP (4x CPU, slow 4G) | 1144 ms | 1520 ms |
| Mobile CLS | 0 | 0 |
| FPS, desktop / mobile | 60 / 61 | 60 / 60 |
| Serious axe violations | 0 | 0 |
| Horizontal overflow | none | none |
| `noHoverChange` | FAQ rows, logo (recheck) | none |
| `colorOnly` | nav, header CTA, text links (recheck) | 3 |
| Idle motion | none | none |

No loader. Audit: 0 FAIL, 9 WARN.

## Notes on the evidence

- **Home hover was re-measured.** The site's smooth scrolling was still moving when the jury script measured, so its home hover result (1 target, no change) was wrong. The critic used `hover-recheck/` instead, taken with instant scrolling.
- **`invisibleFocus` was a false alarm.** Checked separately after scrolling settled: "Today" and "Ask for a demo" are both on screen with a solid 2 px outline. The critic had treated them as unverified.
- **The mid-page landing is real.** Re-tested: after the click, the new page starts at 3176 px and takes about a second to reach the top.
- **The 404 serves two `<title>` tags**, the homepage one first and "404: This page could not be found." second. A custom 404 with its own metadata should fix that.
- WebGL would have run on a software GPU, so treat FPS as a floor.

Not scored: anything stills can't show (how motion feels, sound), form submission, open FAQ states, and the "With your own tool" state.
