# site-compliance-stinger

Makes a small-business website compliant and proves it. Paired Drone: `site-compliance-wasp-drone`.

## Guide map

| You need to | Read | Uses |
|---|---|---|
| Get a baseline or re-check | [guides/02-run-the-test-kit.md](guides/02-run-the-test-kit.md) | `scripts/compliance-scan.mjs`, Lighthouse, manual passes |
| Fix accessibility | [guides/01-audit-and-fix-accessibility.md](guides/01-audit-and-fix-accessibility.md) | `references/REFERENCE.md` criteria table |
| Fix texting and email consent | [guides/03-form-consent-sms-and-email.md](guides/03-form-consent-sms-and-email.md) | `references/templates/form-consent-snippets.md` |
| Handle pixels and visitor identification | [guides/04-privacy-and-tracking.md](guides/04-privacy-and-tracking.md) | scan tracker inventory |
| Draft legal pages | [guides/05-legal-pages.md](guides/05-legal-pages.md) | accessibility statement, privacy policy, SMS terms templates |
| Sign off before launch | [guides/06-signoff-report.md](guides/06-signoff-report.md) | `references/templates/signoff-report.md` |

## Research

- Sources: 19 primary pages fetched 2026-10-19, listed with URLs at the end of the distillation. The raw fetched notes stay in the source repository and are not shipped.
- Cited distillation: [references/research/distilled-site-compliance.md](references/research/distilled-site-compliance.md), with its conflicts and thin spots listed at the end.
- Re-research every six months: TCPA revocation dates, A2P carrier rules and pixel litigation move fast.

Not legal advice. Legal pages produced with this skill are drafts for the business owner or a lawyer.
