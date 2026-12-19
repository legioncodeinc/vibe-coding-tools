// Helpers for the crew compliance hook: secret scrub, command splitting, path discovery and
// project config. Node standard library only. Works the same on macOS, Linux and Windows.
import { existsSync, readFileSync, statSync } from "node:fs";
import vm from "node:vm";
import { homedir } from "node:os";
import { dirname, isAbsolute, join, resolve, sep, win32 } from "node:path";
import { projectConfigPath } from "./interstellar-env.mjs";

export const ROLES = ["TARS", "OWEL", "MOON", "CASE", "KIPP", "LADY", "MURPH", "COOP", "RANGER", "BRAND"];
// BRAND may spawn only for an incident it leads. The hook cannot see that scope, so BRAND is allowed.
export const SPAWNERS = new Set(["TARS", "BRAND"]);
export const OWNER_LINE_ROLES = new Set(["TARS", "RANGER", "BRAND"]);
export const SESSION_ID = /^[A-Za-z0-9._-]{1,120}$/;
export const DEFAULT_LEDGER = join("library", "knowledge", "private", "ledger", "ledger.jsonl");
const MAX_CONFIG_BYTES = 64 * 1024;

// ---------- secret scrub: runs on everything sent to Jev, logged, or put in a warning ----------
const SCRUB = [
  [/\bapikey_[A-Za-z0-9_\-]+/g, "[redacted]"],
  [/\bsk-[A-Za-z0-9_\-]{8,}/g, "[redacted]"],
  [/\b(gh[pousr]_[A-Za-z0-9]{16,}|github_pat_[A-Za-z0-9_]{16,})/g, "[redacted]"],
  [/\bxox[abposr]-[A-Za-z0-9-]{8,}/g, "[redacted]"],
  [/\bAKIA[0-9A-Z]{16}\b/g, "[redacted]"],
  [/\bdp\.(st|pt|ct|sa|scim)\.[A-Za-z0-9_.\-]+/g, "[redacted]"],
  [/\beyJ[A-Za-z0-9_\-]+\.[A-Za-z0-9_\-]+\.[A-Za-z0-9_\-]+/g, "[redacted]"],
  [/\b(Bearer|Basic|Token)\s+[A-Za-z0-9._\-~+/=]{8,}/gi, "$1 [redacted]"],
  [/\b([A-Za-z][A-Za-z0-9+.\-]*:\/\/)[^\s:@/]+:[^\s@/]+@/g, "$1[redacted]@"],
  [/\b([A-Z0-9_]{0,40}(?:KEY|TOKEN|SECRET|PASSWORD|PASSWD|PAT|DSN|CREDENTIALS?)[A-Z0-9_]{0,40})(\s*[=:]\s*)("[^"]*"|'[^']*'|\S+)/g, "$1$2[redacted]"],
  [/\b(api[_-]?key|access[_-]?token|auth[_-]?token|token|secret|client[_-]?secret|password)(["']?\s*[=:]\s*)("[^"]*"|'[^']*'|\S+)/gi, "$1$2[redacted]"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?(-----END [A-Z ]*PRIVATE KEY-----|$)/g, "[redacted]"],
  [/\b[0-9a-fA-F]{32,}\b/g, "[hex]"],
  // Long base64-ish runs: only mixed case plus digits with a 24+ character stretch and no / - _ separator,
  // so paths, UUIDs, local_ session ids and branch names survive.
  [/[A-Za-z0-9+/_\-]{32,}={0,2}/g, (m) => (/[A-Z]/.test(m) && /[a-z]/.test(m) && /\d/.test(m) && m.split(/[/_\-]/).some((p) => p.length >= 24) ? "[redacted]" : m)],
];

export function makeScrub(getSecret) {
  const scrub = (s) => {
    let out = String(s);
    const secret = getSecret();
    if (secret) out = out.split(secret).join("[redacted]");
    for (const [re, rep] of SCRUB) out = out.replace(re, rep);
    return out;
  };
  const scrubDeep = (v) => (typeof v === "string" ? scrub(v)
    : Array.isArray(v) ? v.map(scrubDeep)
      : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, scrubDeep(x)])) : v);
  return { scrub, scrubDeep };
}

// ---------- command splitting ----------
// Split on &&, ||, ;, |, a lone & (not 2>&1 or &>) and newlines. Each part keeps its raw text (with leading
// VAR=value assignments) and a stripped form to match on. Backslashes are left alone, so C:\path survives.
export function segments(cmd) {
  const text = String(cmd);
  const parts = [];
  let cur = "", quote = null;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      cur += ch;
      if (ch === "\\" && quote === '"' && i + 1 < text.length) { cur += text[++i]; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"') { quote = ch; cur += ch; continue; }
    if (ch === "\\" && i + 1 < text.length) { cur += ch + text[++i]; continue; }
    const pair = text.slice(i, i + 2);
    if (pair === "&&" || pair === "||") { parts.push(cur); cur = ""; i += 1; continue; }
    if (ch === ";" || ch === "|" || ch === "\n" || ch === "\r") { parts.push(cur); cur = ""; continue; }
    if (ch === "&" && text[i - 1] !== "<" && text[i - 1] !== ">" && text[i + 1] !== ">") { parts.push(cur); cur = ""; continue; }
    cur += ch;
  }
  parts.push(cur);
  return parts
    .map((raw) => raw.trim())
    .filter(Boolean)
    .map((raw) => ({
      raw,
      s: raw.replace(/^(\w+=\S*\s+)+/, "").replace(/^(doppler run\b.*?--\s+|env\s+(\S+=\S+\s+)*|time\s+)/, ""),
    }));
}

export const unquote = (p) => String(p).replace(/^["']|["']$/g, "");
export const isAbs = (p) => isAbsolute(p) || win32.isAbsolute(p);

// Resolve a path argument from a command against the tracked directory. Handles ~, POSIX and Windows forms.
export function expandPath(p, dir, home = homedir()) {
  const x = unquote(p).replace(/^~(?=[\\/]|$)/, home);
  if (isAbs(x)) return win32.isAbsolute(x) && !isAbsolute(x) ? win32.resolve(x) : resolve(x);
  return resolve(dir, x);
}

// ---------- discovery ----------
// The Claude desktop app's data folder, which holds claude-code-sessions/. Never a fixed user path.
export function desktopSessionsDir(env = process.env, platform = process.platform) {
  if (env.INTERSTELLAR_DESKTOP_DIR) return resolve(env.INTERSTELLAR_DESKTOP_DIR);
  const home = homedir();
  let base;
  if (platform === "darwin") base = join(home, "Library", "Application Support", "Claude");
  else if (platform === "win32") base = join(env.APPDATA || join(home, "AppData", "Roaming"), "Claude");
  else base = join(env.XDG_CONFIG_HOME || join(home, ".config"), "Claude");
  return join(base, "claude-code-sessions");
}

// Walk up from cwd to the repository: the first folder with a project config or a .git entry.
export function findRepoRoot(cwd) {
  // Only a path native to this machine: a Windows path seen on macOS (or the reverse) names no folder here.
  if (typeof cwd !== "string" || !cwd || !isAbsolute(cwd)) return null;
  let dir = resolve(cwd);
  for (let i = 0; i < 64; i += 1) {
    if (projectConfigPath(dir) || existsSync(join(dir, ".git"))) return dir;
    const up = dirname(dir);
    if (up === dir) break;
    dir = up;
  }
  return existsSync(cwd) ? resolve(cwd) : null;
}

// Project config (schema v1). Missing or invalid means null: generic checks only.
export function loadProjectConfig(repoRoot) {
  if (!repoRoot) return { config: null, path: null, error: null };
  const path = projectConfigPath(repoRoot);
  if (!path) return { config: null, path: null, error: null };
  try {
    if (statSync(path).size > MAX_CONFIG_BYTES) return { config: null, path, error: "config too large" };
    const doc = JSON.parse(readFileSync(path, "utf8"));
    if (!doc || typeof doc !== "object" || doc.schemaVersion !== 1) return { config: null, path, error: "config is not schema v1" };
    return { config: doc, path, error: null };
  } catch (e) {
    return { config: null, path, error: `config unreadable (${e.name})` };
  }
}

// A repo-relative path from the config, kept inside the repository.
export function repoPath(repoRoot, rel, fallback) {
  const value = typeof rel === "string" && rel && !isAbs(rel) ? rel : fallback;
  const full = resolve(repoRoot, value);
  return insidePath(full, repoRoot) ? full : resolve(repoRoot, fallback);
}

// Config regexes come from the repository, so each match runs in a fresh vm context with a
// deadline: a catastrophic pattern times out (counted as no match) instead of pinning a CPU.
export const REGEX_TIMEOUT_MS = 50;
export const REGEX_MAX_INPUT = 8192;
const REGEX_RUN = new vm.Script("new RegExp(src).test(s)");

export function boundedMatcher(src) {
  const matcher = {
    source: src,
    timedOut: 0,
    test(text) {
      const s = String(text ?? "").slice(0, REGEX_MAX_INPUT);
      try {
        return REGEX_RUN.runInNewContext({ src, s }, { timeout: REGEX_TIMEOUT_MS }) === true;
      } catch {
        matcher.timedOut += 1;
        return false;
      }
    },
  };
  return matcher;
}

// Compile config regexes; a bad one is reported, never thrown.
export function compileAll(list, errors, label) {
  const out = [];
  for (const src of Array.isArray(list) ? list : []) {
    if (typeof src !== "string" || !src || src.length > 500) { errors.push(`${label}: not a string`); continue; }
    try { new RegExp(src); } catch { errors.push(`${label}: invalid regex`); continue; }
    out.push(boundedMatcher(src));
  }
  return out;
}

// child is parent or lies under it, compared by whole path segments (so /repo-x is not inside /repo).
export function insidePath(child, parent) {
  if (!child || !parent) return false;
  const fold = (x) => (process.platform === "win32" ? x.toLowerCase() : x);
  const a = fold(resolve(child)), b = fold(resolve(parent));
  return a === b || a.startsWith(b.endsWith(sep) ? b : b + sep);
}
export const samePathPrefix = insidePath;
