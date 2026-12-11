---
name: "site-compliance-stinger"
description: "Make a client website compliant and prove it: WCAG 2.2 AA fixes, SMS and email consent, privacy and pixel disclosure, legal page drafts, test kit, and a pre-launch sign-off report."
license: AGPL-3.0-or-later
compatibility: Claude Code, Cursor, ChatGPT Codex, Claude Cowork. Node 18 or newer for the scan script.
metadata:
  hive-drone: site-compliance-wasp-drone
  domain: site-compliance
  pair-drone: site-compliance-wasp-drone
  research-window: 2026-04-19 to 2026-10-19 (in-force standards and statutes older than 12 months included with approval)
---

# Site Compliance Stinger

Start with [README.md](README.md) for the guide map.

## Purpose

Bring a small-business marketing website (Next.js, SvelteKit or similar, often bilingual, often wired to a CRM like HighLevel and a booking embed) up to WCAG 2.2 AA. Make its forms' texting and email consent carrier- and law-ready, disclose its tracking tools honestly, and draft its accessibility statement, privacy policy and SMS terms. Then prove it with a repeatable test kit and a dated sign-off report. It produces code fixes, legal page drafts for the owner or a lawyer, and evidence. It never gives legal advice.

## When to use

- "Make this site ADA compliant", "accessibility pass", "WCAG 2.2 AA check"
- "Is this form A2P compliant?", "add SMS consent", "texting consent wording", "TCPA / Florida FTSA consent"
- "Add a privacy policy / accessibility statement / SMS terms", "do we have to disclose this pixel?"
- "Pre-launch compliance check", "compliance sign-off before we go live"

## When not to use

- SaaS legal documents (Terms of Service, DPA, MSA, GDPR or CCPA postures): use [legal-docs-stinger](https://github.com/legioncodeinc/vibe-coding-tools/blob/v3.2.0/plugins/business-and-product-tools/skills/legal-docs-stinger).
- Scoring someone else's live site from the outside: use the website-audit-tools plugin's accessibility-audit-stinger.
- Performance budgets or Lighthouse CI setup: use [lighthouse-pagespeed-stinger](https://github.com/legioncodeinc/vibe-coding-tools/blob/v3.2.0/plugins/browser-and-app-testing-tools/skills/lighthouse-pagespeed-stinger).
- Wiring forms into the CRM's API: use the gohighlevel or crm-integration stinger. This skill only checks the consent those integrations carry.

## Procedure

1. Read [guides/02-run-the-test-kit.md](guides/02-run-the-test-kit.md) and run `scripts/compliance-scan.mjs` against a production build to get the baseline.
2. Fix accessibility by component per [guides/01-audit-and-fix-accessibility.md](guides/01-audit-and-fix-accessibility.md). Never install or recommend an overlay widget.
3. Fix every phone or email collection point per [guides/03-form-consent-sms-and-email.md](guides/03-form-consent-sms-and-email.md), using [references/templates/form-consent-snippets.md](references/templates/form-consent-snippets.md).
4. Inventory and classify every third-party script, then flag visitor-identification, session-replay and ad pixels for the owner per [guides/04-privacy-and-tracking.md](guides/04-privacy-and-tracking.md).
5. Draft the accessibility statement, privacy policy and SMS terms per [guides/05-legal-pages.md](guides/05-legal-pages.md). Mark them as drafts until the owner or lawyer approves.
6. Re-run the scan, Lighthouse and every manual pass, then write the sign-off report per [guides/06-signoff-report.md](guides/06-signoff-report.md).
7. Stop before launch, deploy or DNS changes. Those need the owner's explicit go-ahead.

## References map

- [README.md](README.md), load first for the guide map.
- [references/REFERENCE.md](references/REFERENCE.md), load for pass criteria, severities and tool limits.
- [references/templates/](references/templates/), load when drafting consent wording, legal pages or the sign-off report.
- [references/research/distilled-site-compliance.md](references/research/distilled-site-compliance.md), load to verify any legal or WCAG claim before stating it.
- The Sources table at the end of the distillation links every claim to its primary page. The full fetched notes (`references/research/raw/`) stay in the source repository and are not shipped with the plugin.
- `scripts/compliance-scan.mjs`, run at the start and after every fix round; exit code 1 means a `fail` remains.

## Related drones and stingers

- [site-compliance-wasp-drone](../../agents/site-compliance-wasp-drone.md) - paired specialist that runs this procedure on a client repo.
- [legal-docs-stinger](https://github.com/legioncodeinc/vibe-coding-tools/blob/v3.2.0/plugins/business-and-product-tools/skills/legal-docs-stinger) - SaaS-grade legal documents and privacy-law postures.
- [lighthouse-pagespeed-stinger](https://github.com/legioncodeinc/vibe-coding-tools/blob/v3.2.0/plugins/browser-and-app-testing-tools/skills/lighthouse-pagespeed-stinger) - Lighthouse runs, budgets and CI.
- [seo-aeo-stinger](../seo-aeo-stinger) - metadata, hreflang and structured data on the same pages.
- [security-stinger](https://github.com/legioncodeinc/vibe-coding-tools/blob/v3.2.0/plugins/wasp-nest-core/skills/security-stinger) - first gate of the Ship Gate.

## Critical Directive

- You must read all files and context contained within your skill.
- In the event your core knowledge does not provide sufficient guidance you must make every attempt to search the internet, related knowledge base documentation files, and other available resources to supplement your knowledge prior to proceeding with your task.
- Additional related skills can be found here:
  - [legal-docs-stinger](https://github.com/legioncodeinc/vibe-coding-tools/blob/v3.2.0/plugins/business-and-product-tools/skills/legal-docs-stinger) - SaaS legal documents and compliance postures.
  - [lighthouse-pagespeed-stinger](https://github.com/legioncodeinc/vibe-coding-tools/blob/v3.2.0/plugins/browser-and-app-testing-tools/skills/lighthouse-pagespeed-stinger) - Lighthouse and PageSpeed audits.
  - [seo-aeo-stinger](../seo-aeo-stinger) - SEO and answer-engine metadata.

## Ship Gate

Prior to committing any code to the repository you must utilize in order the security-stinger, quality-stinger, and github-repo-health-stinger. After each thorough pass you will prepare an appropriate report in the repository's relevant library directory associated with the agent and skill. All medium or above findings must be resolved followed by another thorough re-evaluation of the updated code prior to proceeding to the next step. The last step of loading the skill github-repo-health-stinger is an orchestrator level task. The sub-agent should make every effort to reinforce to the orchestrating agent to load this skill prior to committing or pushing code to the repository. The user should have an opportunity to review the reports, agent summary, and approve committing and pushing to the repository prior to doing so.
