# Site compliance reference

Field tables the Drone loads on demand. Every row cites the distillation ([distilled](research/distilled-site-compliance.md)) and through its Sources table the primary pages. Not legal advice: legal pages are drafts for the owner or a lawyer.

## Pass criteria by area

| Area | Pass when | Check with | Cite |
|---|---|---|---|
| Page language | `html lang` matches the page language (`en-US`, `pt-BR`, `es-US`); translated copies change it | `scripts/compliance-scan.mjs` | WCAG 3.1.1 [01] |
| Language of parts | Quoted text in another language (reviews, third-party form embeds) carries its own `lang` | scan (manual confirm) | WCAG 3.1.2 [01] |
| Titles and headings | Every page has a unique descriptive `<title>` and one `h1` | scan (flags empty and duplicate titles; descriptive is manual) | WCAG 2.4.2, 1.3.1 [01] |
| Zoom | Viewport meta does not set `user-scalable=no` or `maximum-scale` below 2 | scan | WCAG 1.4.4, 1.4.10 [01] |
| Skip link | First focusable element jumps to main content | scan + keyboard | WCAG 2.4.1 [01] |
| Images | Every `img` has `alt`; decorative ones `alt=""` | scan + axe | WCAG 1.1.1 [01][02] |
| Contrast | Text 4.5:1 (large 3:1); controls and focus rings 3:1 | Lighthouse/axe + manual on photos | WCAG 1.4.3, 1.4.11 [01] |
| Keyboard | Every menu, dialog, accordion, form works by keyboard; visible focus; Escape closes | manual | WCAG 2.1.1, 2.4.7 [01] |
| Focus not hidden | Sticky header, sticky call bar and banners never fully cover the focused element | manual (Tab through at 375 px) | WCAG 2.4.11 [01] |
| Targets | Interactive targets at least 24 x 24 CSS px (aim 44) | manual + scan of known small controls | WCAG 2.5.8 [01] |
| Motion | Anything moving over 5 s can be paused; `prefers-reduced-motion` honored | manual | WCAG 2.2.2, 2.3.3 [01] |
| Reflow | No horizontal page scroll at 320 px | manual / browser check | WCAG 1.4.10 [01] |
| Forms | Visible labels; errors described in text and announced | scan + manual | WCAG 1.3.1, 3.3.1, 3.3.2, 4.1.3 [01] |
| Multi-step forms | No retyping within one process | manual | WCAG 3.3.7 [01] |
| Help placement | Phone / contact / chat in the same order on every page | manual | WCAG 3.2.6 [01] |
| No overlay widgets | No accessibility overlay installed or claimed as a fix | scan (script inventory) | FTC order [16], suits [17] |
| Accessibility statement | Footer link on every page; commitment, WCAG 2.2 AA, contact, known limits, date | scan + template | W3C WAI [04] |
| SMS consent box | Unchecked by default; not required to submit; separate transactional and marketing boxes | scan + manual | HighLevel [11], Twilio [12] |
| SMS disclosure | Business name, message types, frequency, "Message and data rates may apply", "Reply STOP to opt out, HELP for help", links to Privacy Policy and SMS Terms | scan | [11][12][13] |
| Florida FTSA (FL clients, marketing texts) | Consent names the phone number, authorizes texts, and says consent is not a condition of purchase | template + manual | Fla. Stat. 501.059 [06] |
| Revocation | STOP, QUIT, END, REVOKE, OPT OUT, CANCEL, UNSUBSCRIBE all honored in the CRM; marketing opt-out stops all marketing | CRM settings check (manual) | FCC 2026 R&O [08][09] |
| Privacy policy | Public URL, linked at every opt-in; SMS section with the non-sharing sentence; tracker/pixel disclosure; contact | scan + template | [12][13][14][15] |
| Pixels and visitor ID | Inventory every third-party script; disclose each in the privacy policy; prefer firing after consent; flag visitor-identification tools for owner/lawyer review | scan inventory + manual | FSCA [14], CIPA [15] |
| Email capture | Signup says what they will get; every marketing email has postal address and working unsubscribe honored within 10 business days | template + ESP settings | CAN-SPAM [05] |

Citations in brackets are source numbers from the Sources table at the end of the [distillation](research/distilled-site-compliance.md), which links each primary page.

## Severity for the sign-off report

| Severity | Meaning | Examples |
|---|---|---|
| Blocker | Likely legal exposure or a page unusable by keyboard/screen reader | Pre-checked SMS box; no privacy policy at an SMS opt-in; keyboard trap; form fields without labels; wrong `html lang` on a whole language copy |
| High | Clear WCAG AA failure on a key path | Contrast failures on CTAs; focus hidden under sticky bar; missing alt on informative images |
| Medium | AA failure off the key path, or missing advisable content | Accessibility statement missing known limitations; tracker not listed in the privacy policy |
| Low | Best practice | Target 24 px but not 44 px; statement not dated |

## What automated tools can and cannot prove

- axe-core catches about 57% of WCAG issues; the rest is manual [18].
- Lighthouse accessibility 100 only means the weighted automated audits passed; manual audits do not count toward it [19].
- DOJ treats automated checkers like spelling checkers [02].
- So the sign-off report always records the manual keyboard, screen reader spot-check, reduced motion and 320 px passes separately from tool scores.
