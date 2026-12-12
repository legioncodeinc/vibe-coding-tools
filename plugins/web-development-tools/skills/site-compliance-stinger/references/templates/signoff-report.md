# Pre-launch compliance sign-off report template

Save as `library/requirements/reports/compliance/{YYYY-MM-DD}-compliance-signoff.md` in the client site's repo (follow the site's existing library layout if it differs). No em dashes. Severity scale from `../REFERENCE.md`.

---

# Compliance sign-off: {Site} ({YYYY-MM-DD})

**Result:** {PASS / PASS WITH CONDITIONS / FAIL}. {One sentence: what blocks or what remains.}

**Scope:** {URLs or sitemap, languages, build commit, environment (local production build / preview / live)}.

**Not legal advice.** Legal pages listed below are drafts awaiting {owner / lawyer} approval.

## Tool results

| Check | Result | Evidence |
|---|---|---|
| `compliance-scan.mjs` | {N pages, N blockers, N high} | {path to JSON} |
| axe (rendered, per page) | {violations} | {path} |
| Lighthouse accessibility (mobile) | {scores per key page} | {path} |

Automated tools find roughly half of WCAG issues; the manual passes below are required [18][19].

## Manual passes

| Pass | Result | Notes |
|---|---|---|
| Keyboard only (Tab, Shift+Tab, Enter, Space, Escape) on every template | | |
| Focus never hidden by sticky header / call bar / banners (2.4.11) | | |
| Screen reader spot check ({NVDA/VoiceOver}) home, a service page, the form | | |
| 320 px reflow, 200% zoom | | |
| Reduced motion and the pause control | | |
| Each language: html lang, language-of-parts on foreign text | | |

## Findings

| # | Severity | Area | Page(s) | Problem | Fix | Status |
|---|---|---|---|---|---|---|

## Consent and privacy evidence

- SMS consent wording on the live form (copied verbatim): {...}
- Checkbox defaults: {unchecked / optional, verified how}
- Privacy Policy URL: {...} (SMS section and non-sharing sentence present: {yes/no})
- SMS Terms URL: {...}
- Third-party scripts found by the scan: {list}; each listed in the privacy policy: {yes/no}
- CRM opt-out keywords verified: {yes/no, how}

## Legal pages

| Page | URL | Status |
|---|---|---|
| Accessibility statement | | {draft / approved by ... on ...} |
| Privacy Policy | | |
| SMS Terms | | |

## Sign-off

- Prepared by: {agent / person}, {date}
- Approved for launch by: {owner}, {date}
