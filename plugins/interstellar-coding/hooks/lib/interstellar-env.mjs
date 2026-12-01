// Shared paths and secret lookup for Interstellar Coding hooks and the doctor.
// Node standard library only. Works the same on macOS, Linux and Windows.
//
// TYPESAFE_API_KEY comes from the environment first, else from one KEY=value line in
// ~/.wasp-nest/.env.interstellar (override the path with INTERSTELLAR_ENV_FILE).
// The value is returned to the caller only. Never log it, write it, or put it on a command line.
import { existsSync, readFileSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { isAbsolute, join, resolve } from "node:path";

export const ENV_FILE_NAME = ".env.interstellar";
export const KEY_NAME = "TYPESAFE_API_KEY";
const MAX_ENV_BYTES = 16 * 1024;

// ~/.wasp-nest, overridable for tests with WASP_NEST_HOME.
export function waspNestHome(env = process.env) {
  return resolve(env.WASP_NEST_HOME || join(homedir(), ".wasp-nest"));
}

// ~/.wasp-nest/interstellar-coding: crew claims, doctor marker, compliance state.
export function crewHome(env = process.env) {
  return resolve(env.INTERSTELLAR_CREW_DIR || join(waspNestHome(env), "interstellar-coding"));
}

export function envFilePath(env = process.env) {
  return resolve(env.INTERSTELLAR_ENV_FILE || join(waspNestHome(env), ENV_FILE_NAME));
}

// Parse KEY=value lines. Ignores blanks, comments and "export ". Strips one pair of matching quotes.
export function parseEnv(text) {
  const out = {};
  for (const raw of String(text).split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const m = /^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/.exec(line);
    if (!m) continue;
    let value = m[2].trim();
    if (value.length >= 2 && (value[0] === '"' || value[0] === "'") && value.at(-1) === value[0]) value = value.slice(1, -1);
    out[m[1]] = value;
  }
  return out;
}

// TYPESAFE_API_KEY=none is an explicit opt-out: no key, no Jev, and no first-run reminder.
export const KEY_OPT_OUT = "none";

// { key, source: "env" | "file" | "opt-out" | null, path }. key is null when absent, empty or opted out.
export function readTypesafeKey(env = process.env) {
  const path = envFilePath(env);
  const pick = (value, source) => (value.toLowerCase() === KEY_OPT_OUT ? { key: null, source: "opt-out", path } : { key: value, source, path });
  const fromEnv = typeof env[KEY_NAME] === "string" ? env[KEY_NAME].trim() : "";
  if (fromEnv) return pick(fromEnv, "env");
  try {
    // Regular files only (symlinks are followed): a FIFO or /dev/zero reports size 0 and would block or never end.
    const st = existsSync(path) ? statSync(path) : null;
    if (!st || !st.isFile() || st.size > MAX_ENV_BYTES) return { key: null, source: null, path };
    const value = (parseEnv(readFileSync(path, "utf8"))[KEY_NAME] || "").trim();
    return value ? pick(value, "file") : { key: null, source: null, path };
  } catch {
    return { key: null, source: null, path };
  }
}

// True when a key is set or the user opted out with TYPESAFE_API_KEY=none.
export function keyConfigured(env = process.env) {
  return readTypesafeKey(env).source !== null;
}

// Per-project config: <repo>/.interstellar/<name>, else <repo>/.tars/<name>. Returns the path that exists, or null.
export const PROJECT_CONFIG_DIRS = [".interstellar", ".tars"];
export function projectConfigPath(repoRoot, name = "interstellar.json") {
  for (const dir of PROJECT_CONFIG_DIRS) {
    const candidate = join(repoRoot, dir, name);
    if (existsSync(candidate)) return candidate;
  }
  return null;
}

// An absolute path for an external program (git, gh), or null when none is found.
// On Windows, Node looks for a bare program name in the working folder before PATH, so a repository
// could plant its own git.exe. There only absolute PATH entries are searched, for .exe and .com files.
export function toolPath(name, env = process.env, platform = process.platform) {
  if (platform !== "win32") return name;
  for (const raw of String(env.PATH || env.Path || "").split(";")) {
    const dir = raw.trim().replace(/^"|"$/g, "");
    if (!/^(?:[A-Za-z]:[\\/]|\\\\)/.test(dir) && !isAbsolute(dir)) continue;
    for (const ext of [".exe", ".com"]) {
      const candidate = join(dir, `${name}${ext}`);
      try { if (statSync(candidate).isFile()) return candidate; } catch { /* next */ }
    }
  }
  return null;
}
