# Distilled research: site compliance for small-business websites

Research window: 2026-04-19 to 2026-10-19 for news, rules and litigation. In-force laws and standards older than 12 months (WCAG 2.2, DOJ guidance, FTC CAN-SPAM guide, Florida statutes, CTIA principles, the FTC accessiBe order) are included with Frank's approval of 2026-10-19, each fetched fresh and dated. Every claim cites its raw file in `raw/`. This is research for building websites, not legal advice; legal pages produced from it go to the owner or a lawyer for review.

## 1. Accessibility: what applies to a private business site

| Claim | Source |
|---|---|
| DOJ's position: ADA Title III covers businesses open to the public, including what they offer on the web. | [02](raw/02-doj-ada-web-guidance.md) |
| There is no DOJ technical regulation for business websites; WCAG "provide helpful guidance" and businesses choose how to comply. | [02](raw/02-doj-ada-web-guidance.md) |
| DOJ's 2024 Title II rule (state and local government) uses WCAG 2.1 AA; dates moved to 2027-04-26 (large) and 2028-04-26 (small). It does not change private-business duties. | [03](raw/03-doj-title-ii-extension-2026.md) |
| Practical target for client sites: WCAG 2.2 AA (current W3C Recommendation, 2024-12-12), which contains all of 2.1 AA plus six new A/AA criteria. | [01](raw/01-w3c-wcag-2-2.md) |
| Litigation is the real driver: 2,045 ADA website suits in H1 2026; Florida 4th (333). Half the suits come from 30 plaintiffs; 80% from 10 law firms. | [17](raw/17-ecomback-2026-midyear-ada-lawsuits.md) |
| Overlays do not protect: 24.25% of H1 2026 suits named sites with a widget; the FTC fined accessiBe $1M (final order 2025-04-22) for claiming its widget makes sites WCAG compliant. | [16](raw/16-ftc-accessibe-final-order.md), [17](raw/17-ecomback-2026-midyear-ada-lawsuits.md) |

### Criteria that most often fail on marketing sites (WCAG 2.2 AA)

| Criterion | Requirement (short) | Typical failure on our sites | Source |
|---|---|---|---|
| 1.1.1 Non-text Content | Text alternative for images | Missing or junk alt; decorative images not `alt=""` | [01](raw/01-w3c-wcag-2-2.md), [02](raw/02-doj-ada-web-guidance.md) |
| 1.3.1 Info and Relationships | Structure programmatic | Fake headings, unlabeled form fields, layout tables | [01](raw/01-w3c-wcag-2-2.md) |
| 1.4.3 Contrast (Minimum) | 4.5:1 text, 3:1 large | Text over photos, faded footers, lime-on-white | [01](raw/01-w3c-wcag-2-2.md) |
| 1.4.10 Reflow | Works at 320 CSS px wide | Horizontal scroll on phones | [01](raw/01-w3c-wcag-2-2.md) |
| 1.4.11 Non-text Contrast | 3:1 for controls and focus | Ghost buttons, faint borders | [01](raw/01-w3c-wcag-2-2.md) |
| 1.4.12 Text Spacing | Survives 1.5 line height etc. | Fixed-height cards clip text | [01](raw/01-w3c-wcag-2-2.md) |
| 2.1.1 Keyboard | All functions by keyboard | Hover-only menus, div buttons | [01](raw/01-w3c-wcag-2-2.md), [02](raw/02-doj-ada-web-guidance.md) |
| 2.2.2 Pause, Stop, Hide | Control for motion over 5 s | Marquees, carousels, Ken Burns, intro animations | [01](raw/01-w3c-wcag-2-2.md) |
| 2.4.1 Bypass Blocks | Skip repeated blocks | No skip link | [01](raw/01-w3c-wcag-2-2.md) |
| 2.4.7 Focus Visible | Focus indicator visible | `outline: none` | [01](raw/01-w3c-wcag-2-2.md) |
| 2.4.11 Focus Not Obscured (Min) (new) | Focused item not fully hidden by author content | Sticky header, sticky call bar, cookie banner covering focus | [01](raw/01-w3c-wcag-2-2.md) |
| 2.5.7 Dragging Movements (new) | Single-pointer alternative | Slider/carousel drag only | [01](raw/01-w3c-wcag-2-2.md) |
| 2.5.8 Target Size (Min) (new) | 24 x 24 CSS px (exceptions apply) | Tiny icon links, language switch, footer socials | [01](raw/01-w3c-wcag-2-2.md) |
| 3.1.1 Language of Page | `html lang` correct | Translated pages keeping `lang="en"` | [01](raw/01-w3c-wcag-2-2.md) |
| 3.1.2 Language of Parts | Language of passages marked | English reviews or form embeds inside a Portuguese/Spanish page without `lang="en"` | [01](raw/01-w3c-wcag-2-2.md) |
| 3.2.6 Consistent Help (new, A) | Help in same relative order | Phone/contact moving around between pages | [01](raw/01-w3c-wcag-2-2.md) |
| 3.3.1 / 3.3.2 | Errors described; labels present | Placeholder-only fields, color-only errors | [01](raw/01-w3c-wcag-2-2.md), [02](raw/02-doj-ada-web-guidance.md) |
| 3.3.7 Redundant Entry (new, A) | Don't make users retype in one process | Multi-step quote forms asking again | [01](raw/01-w3c-wcag-2-2.md) |
| 3.3.8 Accessible Authentication (Min) (new) | No memory/puzzle tests to log in | CAPTCHA-only gates | [01](raw/01-w3c-wcag-2-2.md) |
| 4.1.2 Name, Role, Value | Controls expose name/role/state | Icon buttons without names, custom toggles | [01](raw/01-w3c-wcag-2-2.md) |
| 4.1.3 Status Messages | Announced without focus | Form success/error not announced | [01](raw/01-w3c-wcag-2-2.md) |

### Testing tools and their limits

| Claim | Source |
|---|---|
| axe-core finds about 57% of WCAG issues automatically; covers WCAG 2.0/2.1/2.2 A to AAA; "incomplete" results need manual review. | [18](raw/18-deque-axe-core-readme.md) |
| Lighthouse accessibility = weighted average of pass/fail axe audits (weights 3 to 10); manual audits do not affect the score, so 100 is not proof of accessibility. | [19](raw/19-chrome-lighthouse-a11y-scoring.md) |
| Lighthouse's own manual list: ARIA roles and labels on custom controls, no focus traps, keyboard focusability, purpose/state, logical tab order, focus to new content, offscreen content hidden, landmarks, visual order = DOM order. | [19](raw/19-chrome-lighthouse-a11y-scoring.md) |
| DOJ: automated checkers are like spelling checkers; pair them with manual review. | [02](raw/02-doj-ada-web-guidance.md) |

### Accessibility statement

| Element | Required or advisable | Source |
|---|---|---|
| Commitment, standard applied (WCAG 2.2 AA), contact for problems | Minimum | [04](raw/04-w3c-wai-accessibility-statements.md) |
| Known limitations in plain words, measures taken, tested environments, date | Advisable | [04](raw/04-w3c-wai-accessibility-statements.md) |
| Linked from the footer with the same link name on every page | Placement | [04](raw/04-w3c-wai-accessibility-statements.md) |

## 2. Texting (SMS) consent on website forms

### Law

| Claim | Source |
|---|---|
| FCC "one-to-one consent" rule was vacated (11th Cir., January 2025) and the prior definition of prior express written consent restored. | [10](raw/10-tcpa-one-to-one-vacated.md) |
| FCC 2026 Report and Order on revocation: a marketing opt-out stops all future marketing calls/texts from that sender; informational revocations are category-specific; a sender may designate one exclusive, clearly disclosed revocation method; otherwise any reasonable method counts. | [09](raw/09-fcc-tcpa-revocation-2026-cullen.md) |
| Standardized revocation words that must be honored when reply-text is the method: stop, quit, end, revoke, opt out, cancel, unsubscribe. | [08](raw/08-fcc-tcpa-revocation-2026-insideglobaltech.md) |
| Effective 30 days after Federal Register publication; publication date not yet confirmed in sources. | [08](raw/08-fcc-tcpa-revocation-2026-insideglobaltech.md), [09](raw/09-fcc-tcpa-revocation-2026-cullen.md) |
| Florida FTSA 501.059: sales calls/texts with an automated system need prior express written consent: signed (electronic/checkbox per 2023 amendment), authorizes calls/texts, names the phone number, and clearly discloses that consent is not a condition of purchase. | [06](raw/06-fl-stat-501-059-ftsa.md) |
| FTSA texts: consumer must reply STOP first; sender has 15 days; damages $500 minimum, up to triple if willful. | [06](raw/06-fl-stat-501-059-ftsa.md) |

### Carrier and platform rules (A2P 10DLC)

| Requirement | Source |
|---|---|
| SMS checkbox unchecked by default, not required to submit the form; phone number alone is not consent. | [11](raw/11-highlevel-a2p-10dlc-best-practices.md), [12](raw/12-twilio-a2p-10dlc-approval.md) |
| Separate marketing and non-marketing (transactional) consent. | [11](raw/11-highlevel-a2p-10dlc-best-practices.md) |
| Disclosure next to the box: business name, message types, frequency, "Message and data rates may apply", HELP and STOP, links to Privacy Policy and Terms. | [11](raw/11-highlevel-a2p-10dlc-best-practices.md), [12](raw/12-twilio-a2p-10dlc-approval.md) |
| Privacy Policy must address SMS and state mobile opt-in data is not shared or sold to third parties for marketing (Twilio example sentence). | [12](raw/12-twilio-a2p-10dlc-approval.md), [13](raw/13-ctia-messaging-principles-secondary.md) |
| Consent applies only to the sender and campaign; not transferable; no purchased lists. | [13](raw/13-ctia-messaging-principles-secondary.md) |

## 3. Email capture (CAN-SPAM)

| Requirement | Source |
|---|---|
| Honest headers and subject; identify ads; physical postal address; clear opt-out honored within 10 business days, working 30 days after send; no fee to opt out; vendor use does not shift liability; up to $53,088 per email; no B2B exception. | [05](raw/05-ftc-can-spam-guide.md) |

## 4. Tracking pixels and visitor identification

| Claim | Source |
|---|---|
| Plaintiffs use wiretap laws against third-party pixels and session replay; vendors can be treated as separate parties to the communication. | [15](raw/15-cipa-pixel-litigation-overview.md) |
| Florida's FSCA (934.01 et seq.) is now being used for pixel claims; a Middle District of Florida court let one proceed; damages at least $100/day or $1,000 plus punitive damages. | [14](raw/14-fsca-pixel-litigation-2026.md) |
| California SB 690 would move CIPA pen-register website claims to the Attorney General from 2027-01-01, leaving wiretap theories in place. | [14](raw/14-fsca-pixel-litigation-2026.md) |
| A named risk factor: tags that fire before consent is given contradict the banner. | [15](raw/15-cipa-pixel-litigation-overview.md) |
| Florida Digital Bill of Rights covers only controllers with over $1 billion revenue (plus other tests), so small Florida businesses are outside it. | [07](raw/07-fl-stat-501-702-fdbr.md) |

## 5. Conflicts and thin coverage (stated, not smoothed)

- FCC revocation order dates differ across secondary sources (2026-09-09 issuance and 2026-09-30 vote vs 2026-10-01 release); the effective date depends on Federal Register publication, not found yet. Prefer the FCC text. [08](raw/08-fcc-tcpa-revocation-2026-insideglobaltech.md), [09](raw/09-fcc-tcpa-revocation-2026-cullen.md)
- FTSA calling hours and per-24-hour limits: secondary blogs disagree and the fetched statute text did not include them. Treat as unverified. [06](raw/06-fl-stat-501-059-ftsa.md)
- CTIA Messaging Principles: only vendor summaries were retrieved, not CTIA's PDF. [13](raw/13-ctia-messaging-principles-secondary.md)
- HighLevel's exact sample consent wording lives in a separate guide not fetched; templates in this skill combine the required elements from HighLevel and Twilio instead. [11](raw/11-highlevel-a2p-10dlc-best-practices.md), [12](raw/12-twilio-a2p-10dlc-approval.md)
- Whether a privacy-policy disclosure alone defeats a pixel wiretap claim: not answered by the sources; consent before firing is the safer pattern. [15](raw/15-cipa-pixel-litigation-overview.md)
- Lawsuit counts differ by tracker; use the trend, not exact numbers. [17](raw/17-ecomback-2026-midyear-ada-lawsuits.md)
