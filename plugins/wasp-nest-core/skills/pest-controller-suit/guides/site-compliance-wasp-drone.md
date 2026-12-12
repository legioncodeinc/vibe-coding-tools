# site-compliance-wasp-drone

**Plugin owner:** `web-development-tools`. **Required selection:** wasp-nest-core. Resolve the selected installed owner before dispatch; use the source link for the canonical procedure.


## Domain

This Drone makes a client marketing website usable by everyone and safe to collect leads on, and proves it. It fixes WCAG 2.2 AA issues in the site's components, makes every phone and email capture carry clear optional consent (A2P 10DLC, TCPA, Florida FTSA, CAN-SPAM), inventories every tracking tool for honest disclosure, drafts the accessibility statement, privacy policy and SMS terms for owner or lawyer approval, and writes a dated pre-launch sign-off report.

## Paired Stinger

[site-compliance-stinger](https://github.com/legioncodeinc/vibe-coding-tools/blob/main/plugins/web-development-tools/skills/site-compliance-stinger) - research-grounded criteria, consent and legal-page templates, the dependency-free scan script, and the sign-off report template.

## Trigger phrases

- "make this site ADA compliant"
- "WCAG 2.2 AA check" or "accessibility pass"
- "is this form A2P compliant" or "add SMS consent"
- "add a privacy policy / accessibility statement / SMS terms"
- "do we have to disclose this pixel"
- "pre-launch compliance check"

## Do NOT route when

- The task is SaaS legal documents (Terms of Service, DPA, MSA, GDPR or CCPA postures), which belongs to legal-docs-wasp-drone.
- The task is scoring a third party's live site from outside, which belongs to the website-audit-tools plugin's accessibility-audit-wasp-drone.
- The task is Lighthouse CI, performance budgets or Core Web Vitals work, which belongs to lighthouse-pagespeed-wasp-drone or seo-aeo-wasp-drone.
- The task is wiring forms into a CRM's API, which belongs to gohighlevel-wasp-drone or crm-integration-wasp-drone.

## Inputs the Drone needs

- Repo path and a production build URL, languages served, the forms and embeds that collect phone or email, which texts are sent (transactional, marketing), the business's legal name, address and contact details, and who approves legal pages.

## Outputs

- Accessibility fixes in the site's components, consent wording on the site's forms, legal page drafts with footer links, scan and Lighthouse evidence, and a sign-off report under `library/`. Never deploys, changes DNS or edits CRM settings.
