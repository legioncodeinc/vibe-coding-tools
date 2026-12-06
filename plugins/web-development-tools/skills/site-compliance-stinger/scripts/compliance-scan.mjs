#!/usr/bin/env node
// compliance-scan.mjs (site-compliance-stinger): static, dependency-free pre-launch scan of a website.
// Node 18+. Reads the sitemap (or --paths), fetches each page's server HTML and checks what can be checked
// without a browser. It does NOT replace axe/Lighthouse (rendered checks) or the manual passes in
// guides/02-run-the-test-kit.md: automated tools find roughly half of WCAG issues (research raw/18, raw/19).
//
// Usage:
//   node compliance-scan.mjs https://example.com
//   node compliance-scan.mjs http://localhost:3100 --langs pt=pt,es=es --out report.json
//
// Checks (WCAG references from research raw/01; consent rules from raw/11, raw/12):
//   lang          html lang present; matches --langs prefix map (3.1.1)
//   title         non-empty <title>; one <h1> (2.4.2, 1.3.1)
//   zoom          viewport does not block zoom (1.4.4)
//   skip          a skip link (#main-style anchor) appears before the first nav (2.4.1)
//   img-alt       every <img> has an alt attribute (1.1.1)
//   iframe-title  every <iframe> has a title (4.1.2)
//   label         inputs/selects/textareas have a label, aria-label or aria-labelledby (1.3.1, 3.3.2)
//   empty-control links/buttons with no text and no aria-label (2.4.4, 4.1.2)
//   sms-prechecked  a checkbox mentioning SMS/text/marketing is pre-checked (Blocker)
//   sms-disclosure  page with an SMS checkbox lacks "message and data rates", "STOP", or a privacy link
//   legal-links   site-level: footer links to a privacy policy and an accessibility statement
//   trackers      inventory of third-party script hosts (for the privacy policy disclosure)
//   overlay       known accessibility overlay scripts (FTC accessiBe order, raw/16)
// HTML is parsed with regular expressions: good for server-rendered markup, approximate by nature.
// Anything flagged "check" needs a human look; "fail" is a confirmed problem in the served HTML.

const args = process.argv.slice(2);
const base = (args.find((a) => /^https?:\/\//.test(a)) || '').replace(/\/$/, '');
const opt = (name) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : undefined; };
if (!base) {
  console.error('usage: node compliance-scan.mjs <baseUrl> [--paths /,/about] [--langs pt=pt,es=es] [--out file.json]');
  process.exit(2);
}
// Prefixes may be given with or without the leading slash (pt=pt): Git Bash on Windows rewrites arguments that
// start with '/' into file paths, so the slash-free form is the safe one there.
const langMap = Object.fromEntries((opt('langs') || '').split(',').filter(Boolean).map((p) => p.split('=')).map(([k, v]) => ['/' + k.split('/').filter(Boolean).pop(), v]));
const OVERLAYS = /accessibe|acsbapp|userway|audioeye|equalweb|maxaccess|accessiplus|truabilities/i;

async function pagePaths() {
  if (opt('paths')) {
    // Leading slash optional (about,pt,services); "home" or "." means /. A Windows drive path here means Git
    // Bash rewrote a "/..." argument: rerun with MSYS_NO_PATHCONV=1 or drop the leading slashes.
    return opt('paths').split(',').map((p) => {
      if (/^[A-Za-z]:[\\/]/.test(p)) throw new Error(`--paths got "${p}" (Git Bash path rewrite). Use MSYS_NO_PATHCONV=1 or write paths without the leading slash.`);
      return p === 'home' || p === '.' ? '/' : '/' + p.replace(/^\/+/, '');
    });
  }
  const res = await fetch(`${base}/sitemap.xml`);
  if (!res.ok) throw new Error(`no sitemap at ${base}/sitemap.xml (HTTP ${res.status}); pass --paths`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
}

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? (m[2] ?? m[3] ?? m[4] ?? '') : null;
};
const textOf = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/\s+/g, ' ').trim();

function scanPage(path, html) {
  const out = [];
  const add = (check, level, detail) => out.push({ path, check, level, detail });
  const body = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');

  // lang
  const htmlTag = (html.match(/<html\b[^>]*>/i) || [''])[0];
  const lang = attr(htmlTag, 'lang');
  if (!lang) add('lang', 'fail', 'html has no lang attribute');
  const expected = Object.entries(langMap).find(([prefix]) => path === prefix || path.startsWith(prefix + '/'));
  if (lang && expected && !lang.toLowerCase().startsWith(expected[1].toLowerCase())) add('lang', 'fail', `html lang="${lang}" on a ${expected[1]} page`);
  if (lang && !expected && Object.keys(langMap).length && !/^en/i.test(lang)) add('lang', 'check', `html lang="${lang}" on a default-language page`);

  // title + h1
  const title = textOf((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || ['', ''])[1]);
  if (!title) add('title', 'fail', 'empty or missing <title>');
  const h1s = (body.match(/<h1\b/gi) || []).length;
  if (h1s !== 1) add('title', h1s ? 'check' : 'fail', `${h1s} <h1> elements`);

  // zoom
  const vp = (html.match(/<meta[^>]+name=["']viewport["'][^>]*>/i) || [''])[0];
  const content = attr(vp, 'content') || '';
  const max = content.match(/maximum-scale\s*=\s*([\d.]+)/i);
  if (/user-scalable\s*=\s*(no|0)/i.test(content) || (max && parseFloat(max[1]) < 2)) add('zoom', 'fail', `viewport blocks zoom: ${content}`);

  // skip link before first nav
  const firstNav = body.search(/<nav\b/i);
  const skipAt = body.search(/<a\b[^>]*href=["']#(main|content|main-content)[^"']*["']/i);
  if (skipAt < 0 || (firstNav >= 0 && skipAt > firstNav)) add('skip', 'fail', 'no skip link before the first <nav>');

  // images
  for (const tag of body.match(/<img\b[^>]*>/gi) || []) if (attr(tag, 'alt') === null) add('img-alt', 'fail', `img without alt: ${(attr(tag, 'src') || '').slice(0, 80)}`);
  for (const tag of body.match(/<iframe\b[^>]*>/gi) || []) if (!attr(tag, 'title')) add('iframe-title', 'fail', `iframe without title: ${(attr(tag, 'src') || '').slice(0, 80)}`);

  // labels
  const labelFor = new Set([...body.matchAll(/<label\b[^>]*\bfor=["']([^"']+)["']/gi)].map((m) => m[1]));
  const fieldRe = /<(input|select|textarea)\b[^>]*>/gi;
  let m;
  while ((m = fieldRe.exec(body))) {
    const tag = m[0];
    const type = (attr(tag, 'type') || 'text').toLowerCase();
    if (['hidden', 'submit', 'button', 'reset', 'image'].includes(type)) continue;
    if (attr(tag, 'aria-label') || attr(tag, 'aria-labelledby') || attr(tag, 'title')) continue;
    const id = attr(tag, 'id');
    if (id && labelFor.has(id)) continue;
    const before = body.slice(Math.max(0, m.index - 400), m.index);
    if (before.lastIndexOf('<label') > before.lastIndexOf('</label>')) continue; // wrapped in a label
    add('label', 'fail', `${m[1]}[type=${type}] name="${attr(tag, 'name') || ''}" has no label`);
  }

  // empty links/buttons
  for (const mm of body.matchAll(/<(a|button)\b([^>]*)>([\s\S]*?)<\/\1>/gi)) {
    const [, el, attrs, inner] = mm;
    if (/aria-label(ledby)?=/i.test(attrs) || /aria-hidden=["']true/i.test(attrs)) continue;
    const alts = [...inner.matchAll(/<img\b[^>]*alt=["']([^"']+)["']/gi)].map((x) => x[1]).join(' ');
    if (!textOf(inner) && !alts && !/<svg[\s\S]*?<title>/i.test(inner)) add('empty-control', 'fail', `<${el}${attrs.slice(0, 60)}> has no accessible name`);
  }

  // SMS consent
  const checkboxRe = /<input\b[^>]*type=["']checkbox["'][^>]*>/gi;
  let smsBoxes = 0;
  while ((m = checkboxRe.exec(body))) {
    const around = textOf(body.slice(m.index, m.index + 700)) + ' ' + (attr(m[0], 'name') || '') + ' ' + (attr(m[0], 'id') || '');
    if (!/\b(sms|text messages?|texts|marketing)\b/i.test(around)) continue;
    smsBoxes++;
    if (/\schecked(\s|=|>|\/)/i.test(m[0])) add('sms-prechecked', 'fail', `pre-checked consent box: ${around.slice(0, 90)}`);
  }
  if (smsBoxes) {
    const t = textOf(body);
    if (!/message and data rates may apply/i.test(t)) add('sms-disclosure', 'fail', 'SMS checkbox without "Message and data rates may apply"');
    if (!/\bSTOP\b/.test(t)) add('sms-disclosure', 'fail', 'SMS checkbox without STOP opt-out instructions');
    if (!/href=["'][^"']*privacy/i.test(body)) add('sms-disclosure', 'fail', 'SMS checkbox page has no privacy policy link');
  }

  // third-party scripts
  const hosts = new Set();
  for (const tag of html.match(/<script\b[^>]*\ssrc=["'][^"']+["'][^>]*>/gi) || []) {
    try { const u = new URL(attr(tag, 'src'), base); if (u.origin !== new URL(base).origin) hosts.add(u.host); } catch {}
  }
  for (const h of hosts) if (OVERLAYS.test(h)) add('overlay', 'fail', `accessibility overlay script: ${h}`);
  return { findings: out, hosts: [...hosts], footer: (body.match(/<footer\b[\s\S]*?<\/footer>/i) || [''])[0] };
}

const paths = await pagePaths();
const findings = [];
const trackers = new Map();
let footers = '';
for (const p of paths) {
  const res = await fetch(base + p, { redirect: 'follow' });
  if (!res.ok) { findings.push({ path: p, check: 'http', level: 'fail', detail: `HTTP ${res.status}` }); continue; }
  const r = scanPage(p, await res.text());
  findings.push(...r.findings);
  for (const h of r.hosts) trackers.set(h, (trackers.get(h) || 0) + 1);
  footers += r.footer;
}
if (!/href=["'][^"']*privacy/i.test(footers)) findings.push({ path: '(site)', check: 'legal-links', level: 'fail', detail: 'no footer link to a privacy policy' });
if (!/href=["'][^"']*accessib/i.test(footers)) findings.push({ path: '(site)', check: 'legal-links', level: 'fail', detail: 'no footer link to an accessibility statement' });

const summary = { base, pages: paths.length, fail: findings.filter((f) => f.level === 'fail').length, check: findings.filter((f) => f.level === 'check').length, trackers: Object.fromEntries(trackers) };
const report = { generated: new Date().toISOString(), summary, findings };
if (opt('out')) (await import('node:fs')).writeFileSync(opt('out'), JSON.stringify(report, null, 2));

console.log(`compliance-scan ${base}: ${summary.pages} pages, ${summary.fail} fail, ${summary.check} check`);
const byCheck = {};
for (const f of findings) (byCheck[`${f.level} ${f.check}`] ??= []).push(f);
for (const [k, list] of Object.entries(byCheck)) {
  console.log(`\n${k} (${list.length})`);
  // Page text is untrusted: strip control characters so a hostile page can't inject terminal escape codes.
  for (const f of list.slice(0, 8)) console.log(`  ${f.path}  ${f.detail.replace(/[\u0000-\u001f\u007f-\u009f]/g, '')}`);
  if (list.length > 8) console.log(`  ... ${list.length - 8} more`);
}
console.log('\nthird-party script hosts (disclose in the privacy policy):');
for (const [h, n] of trackers) console.log(`  ${h} (${n} pages)`);
process.exitCode = summary.fail ? 1 : 0; // exitCode, not exit(): lets pending sockets close (avoids a libuv assert on Windows)
