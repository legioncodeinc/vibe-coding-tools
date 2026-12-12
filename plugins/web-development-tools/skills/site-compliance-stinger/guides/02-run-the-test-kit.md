# 02 Run the test kit

Automated tools catch roughly half of WCAG issues (axe: about 57%), and a Lighthouse 100 does not count manual audits. So the kit is tools plus manual passes, every time (source 18, source 19, source 02).

## 1. Build what you test

Test a production build (for example `next build && next start`, or `vite build && vite preview`), not the dev server: dev overlays and unminified code change both scores and markup. Stop the dev server before building if both share an output folder.

## 2. Static scan (no browser, no install)

```bash
node scripts/compliance-scan.mjs http://localhost:3100 --langs pt=pt,es=es --out compliance-scan.json
```

- Reads `/sitemap.xml`, or pass `--paths home,about,pt/quote`.
- Exit code 1 when any `fail` remains.
- On Windows Git Bash, write prefixes without the leading slash (`pt=pt`, `about`), or set `MSYS_NO_PATHCONV=1`: Git Bash rewrites `/...` arguments into file paths.
- Limits: it reads server HTML, so content injected later by JavaScript is not seen. Third-party embeds like ZenMaid or HighLevel forms need the rendered checks below.

## 3. Rendered checks

- **Lighthouse (mobile)** on each template:

  ```bash
  npx lighthouse <url> --form-factor=mobile --throttling-method=devtools --only-categories=accessibility,best-practices,seo --output=json --output-path=<file>
  ```

  Lab performance swings run to run, so compare A/B with the same build and several runs.
- **axe:** use the project's existing Playwright, or any browser automation, and inject `axe-core` (`axe.run()`, fail on `violations`). Installing a new tool needs the owner's approval; Lighthouse already runs axe rules.

## 4. Manual passes (record each in the sign-off report)

1. **Keyboard only:** Tab through header, menus, every CTA, accordions, forms, language switch and footer. Focus is always visible and never fully hidden under sticky UI; Escape closes menus; no traps.
2. **Screen reader spot check** (NVDA on Windows or VoiceOver on Mac/iPhone): home, one service page and the form page. Check the page title, headings list, landmarks, form labels, error announcements, and the language switching on foreign-language passages.
3. **320 px wide and 200% zoom:** no horizontal page scroll; nothing clipped.
4. **Reduced motion:** turn on the OS setting and confirm animations stop. The pause control stops the rest.
5. **Each language:** `html lang`, translated titles and alt text, and foreign passages carrying `lang`.
6. **Forms:** submit empty and invalid. Errors are described in text and announced. The SMS checkbox is unchecked and optional (guide 03).

## 5. Evidence

Save scan JSON, Lighthouse JSON and screenshots next to the sign-off report (guide 06).
