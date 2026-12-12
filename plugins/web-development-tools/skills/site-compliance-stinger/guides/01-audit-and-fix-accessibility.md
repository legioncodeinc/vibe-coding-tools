# 01 Audit and fix accessibility (WCAG 2.2 AA)

Target: WCAG 2.2 Level AA, which includes all of 2.1 AA. DOJ points businesses to WCAG as guidance, and courts and settlements use it as the yardstick (`../references/research/distilled-site-compliance.md` section 1; source 01, source 02, source 03, source 17).

## Order of work

1. **Inventory templates, not pages.** List each distinct layout: home, service, area/location, about, contact/quote, legal, 404. Fix the component, not the page.
2. **Run the scan** (`../scripts/compliance-scan.mjs`, guide 02) and fix every `fail` before manual work.
3. **Fix by component**, working down the criteria table in `../references/REFERENCE.md`. The usual offenders on marketing sites:
   - **Header:** skip link first (2.4.1); menus open on focus and click, close on Escape (2.1.1); visible focus (2.4.7); tap targets at least 24 px, aim 44 (2.5.8); language switch marked with `hreflang` and `lang` on each link (3.1.2).
   - **Sticky bars and banners:** when focus moves under a sticky header or a phone call bar, add `scroll-padding-top` / `scroll-padding-bottom` on `html` so the focused element is never completely hidden (2.4.11).
   - **Hero over photos:** check contrast across the whole area behind the text, not just two sample points: every glyph must meet the ratio at every breakpoint and crop, and for slideshows on every slide. If any part fails, add a scrim or overlay, or move the text onto a solid panel (1.4.3).
   - **Motion:** anything moving more than 5 s (marquees, carousels, Ken Burns, intros) needs a visible pause control. Also honor `prefers-reduced-motion` (2.2.2; 2.3.3 is AAA but cheap).
   - **Accordions/FAQs:** a button inside a heading with `aria-expanded` and `aria-controls`; closed panels hidden from screen readers (4.1.2).
   - **Forms:** visible labels (placeholder is not a label); errors in text, tied to the field, and announced with `aria-live` or focus (3.3.1, 3.3.2, 4.1.3); multi-step forms carry answers forward (3.3.7); no CAPTCHA-only gates (3.3.8).
   - **Images:** informative images get real alt text; decorative ones `alt=""`; images of text are avoided or the text is repeated on the page (1.1.1).
   - **Tables:** `th` with `scope`, a caption; on phones, stacked cards keep labels via `data-label` (1.3.1).
   - **Help:** phone, contact and chat in the same order on every page (3.2.6).
4. **Language versions** (bilingual sites): every translated page sets `html lang` (`pt-BR`, `es-US`). Any passage left in another language gets its own `lang`: quoted reviews, third-party form embeds, brand slogans (3.1.1, 3.1.2).
5. **Never install an overlay widget** or describe one as a fix. The FTC fined accessiBe $1M for claiming its widget makes sites compliant, and a quarter of 2026 lawsuits named sites that had a widget (source 16, source 17).
6. **Re-run the scan and the manual passes** (guide 02), then record results in the sign-off report (guide 06).

## Fix patterns that survive frameworks

| Problem | Next.js / React | SvelteKit |
|---|---|---|
| Page language per locale | `<html lang>` from the `[lang]` root param in the root layout | `transformPageChunk` in `hooks.server` replacing `lang` |
| Focus hidden under sticky UI | `html { scroll-padding-top: <header height>; scroll-padding-bottom: <bar height> }` | same CSS |
| Pause control | Client toggle adding a class on `html` whose CSS targets the moving elements themselves (`.paused .marquee, .paused .hero-slide { animation-play-state: paused }`; `animation-play-state` is not inherited, so setting it on `html` alone does nothing), and that also stops JS carousels and pauses autoplay video; remembered in localStorage | same |
| Skip link | First child of `body`: `<a href="#main" class="skip">` plus `<main id="main" tabindex="-1">` | same |

## Done when

- Scan: zero `fail`.
- Lighthouse accessibility 100 on every template (mobile). This is necessary but not sufficient (source 19).
- Manual passes in guide 02 recorded as passed, or each exception logged with a fix date.
