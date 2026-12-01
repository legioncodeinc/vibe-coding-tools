#!/usr/bin/env node
// Interstellar Coding doctor: first-run setup and health checks. Node standard library only.
//
//   doctor.mjs check [--json] [--repo <path>]
//   doctor.mjs init [--json] [--repo <path>]
//   doctor.mjs project --repo <path> --write <file|->
//   doctor.mjs project --repo <path> --show
//
// The TypeSafe key is never printed, logged or written by this script. Output names only
// where the key came from: "present (env)", "present (file)" or "missing".
import { spawnSync } from "node:child_process";
import { accessSync, constants, existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync, chmodSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, isAbsolute, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { crewHome, envFilePath, KEY_NAME, projectConfigPath, readTypesafeKey, toolPath, waspNestHome } from "../hooks/lib/interstellar-env.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const PACK_ROOT = resolve(HERE, "..");
const IS_WINDOWS = process.platform === "win32";
const REQUIRED_PLUGINS = ["wasp-nest-core", "data-and-ai-tools", "code-audit-tools"];
const OPTIONAL_TOOLS = [
  { name: "git", fix: "Install Git from https://git-scm.com/downloads." },
  { name: "gh", fix: "Install the GitHub CLI from https://cli.github.com and run `gh auth login`." },
];
const MARKER_NAME = "doctor.json";
const CONFIG_DIR = ".interstellar";
const CONFIG_NAME = "interstellar.json";
// Same cap as the compliance hook (hooks/lib/compliance-util.mjs), so a config the doctor accepts is never ignored by the hook.
const MAX_CONFIG_BYTES = 64 * 1024;

// ---------------------------------------------------------------------------
// Project config schema v1 (skills/crew-protocol/references/PROJECT-CONFIG.md)
// ---------------------------------------------------------------------------

const TOP_KEYS = new Set(["schemaVersion", "project", "effortRoot", "ledger", "compliance"]);
const COMPLIANCE_KEYS = new Set(["enabled", "jev", "deploy", "ownerApprovalRequired", "ownerApprovalWindowHours"]);
const DEPLOY_KEYS = new Set(["commands", "productionMarkers", "requirePinnedCleanMainCommit", "requireMurphPassForMerges"]);
const APPROVAL_KEYS = new Set(["name", "pattern"]);

const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

function unknownKeys(obj, allowed, where, errors) {
  for (const key of Object.keys(obj)) if (!allowed.has(key)) errors.push(`${where}: unknown key "${key}"`);
}

function checkRegex(value, where, errors) {
  if (typeof value !== "string" || value === "") {
    errors.push(`${where}: must be a non-empty regex source string`);
    return;
  }
  try {
    new RegExp(value);
  } catch (err) {
    errors.push(`${where}: invalid regex (${err.message})`);
  }
}

function checkRepoPath(value, where, errors) {
  if (typeof value !== "string" || value.trim() === "") {
    errors.push(`${where}: must be a non-empty repo-relative path`);
    return;
  }
  const norm = normalize(value).replace(/\\/g, "/");
  if (isAbsolute(value) || /^[A-Za-z]:/.test(value) || norm === ".." || norm.startsWith("../")) {
    errors.push(`${where}: must be relative to the repository root and stay inside it`);
  }
}

function checkBool(obj, key, where, errors) {
  if (key in obj && typeof obj[key] !== "boolean") errors.push(`${where}.${key}: must be true or false`);
}

// Returns a list of error strings; empty means valid.
export function validateProjectConfig(cfg) {
  const errors = [];
  if (!isObject(cfg)) return ["config must be a JSON object"];
  unknownKeys(cfg, TOP_KEYS, "config", errors);
  if (cfg.schemaVersion !== 1) errors.push("schemaVersion: must be 1");
  if ("project" in cfg && (typeof cfg.project !== "string" || cfg.project.trim() === "")) errors.push("project: must be a non-empty string");
  if ("effortRoot" in cfg) checkRepoPath(cfg.effortRoot, "effortRoot", errors);
  if ("ledger" in cfg) checkRepoPath(cfg.ledger, "ledger", errors);
  if ("compliance" in cfg) {
    const c = cfg.compliance;
    if (!isObject(c)) {
      errors.push("compliance: must be an object");
    } else {
      unknownKeys(c, COMPLIANCE_KEYS, "compliance", errors);
      checkBool(c, "enabled", "compliance", errors);
      checkBool(c, "jev", "compliance", errors);
      if ("deploy" in c) {
        const d = c.deploy;
        if (!isObject(d)) {
          errors.push("compliance.deploy: must be an object (omit it when the project has no production deploy rule)");
        } else {
          unknownKeys(d, DEPLOY_KEYS, "compliance.deploy", errors);
          for (const key of ["commands", "productionMarkers"]) {
            if (!(key in d)) continue;
            if (!Array.isArray(d[key])) errors.push(`compliance.deploy.${key}: must be an array of regex strings`);
            else d[key].forEach((re, i) => checkRegex(re, `compliance.deploy.${key}[${i}]`, errors));
          }
          checkBool(d, "requirePinnedCleanMainCommit", "compliance.deploy", errors);
          checkBool(d, "requireMurphPassForMerges", "compliance.deploy", errors);
        }
      }
      if ("ownerApprovalRequired" in c) {
        if (!Array.isArray(c.ownerApprovalRequired)) {
          errors.push("compliance.ownerApprovalRequired: must be an array of { name, pattern }");
        } else {
          c.ownerApprovalRequired.forEach((item, i) => {
            const where = `compliance.ownerApprovalRequired[${i}]`;
            if (!isObject(item)) return errors.push(`${where}: must be an object with name and pattern`);
            unknownKeys(item, APPROVAL_KEYS, where, errors);
            if (typeof item.name !== "string" || item.name.trim() === "") errors.push(`${where}.name: must be a non-empty string`);
            checkRegex(item.pattern, `${where}.pattern`, errors);
          });
        }
      }
      if ("ownerApprovalWindowHours" in c) {
        const h = c.ownerApprovalWindowHours;
        if (typeof h !== "number" || !Number.isFinite(h) || h <= 0) errors.push("compliance.ownerApprovalWindowHours: must be a positive number");
      }
    }
  }
  return errors;
}

// ---------------------------------------------------------------------------
// Checks
// ---------------------------------------------------------------------------

const result = (id, status, message, fix = "") => ({ id, status, message, fix });

function writable(dir) {
  try {
    accessSync(dir, constants.W_OK);
    return statSync(dir).isDirectory();
  } catch {
    return false;
  }
}

function checkNode() {
  const major = Number(process.versions.node.split(".")[0]);
  return major >= 18
    ? result("node", "PASS", `Node ${process.versions.node}`)
    : result("node", "FAIL", `Node ${process.versions.node} is older than 18`, "Install Node 18 or newer from https://nodejs.org.");
}

function checkDir(id, dir) {
  if (!existsSync(dir)) return result(id, "FAIL", `${dir} does not exist`, "Run the doctor's init step: /interstellar-coding:doctor");
  if (!writable(dir)) return result(id, "FAIL", `${dir} is not a writable folder`, `Make ${dir} a folder your user account can write to.`);
  return result(id, "PASS", `${dir} exists and is writable`);
}

function checkEnvFile(env) {
  const path = envFilePath(env);
  if (!existsSync(path)) {
    return result("env-file", "WARN", `${path} does not exist`, "Run /interstellar-coding:doctor to create it from the template.");
  }
  if (IS_WINDOWS) return result("env-file", "PASS", `${path} exists (permissions are not checked on Windows)`);
  const mode = statSync(path).mode & 0o777;
  if (mode & 0o077) {
    return result("env-file", "FAIL", `${path} is readable by other users (mode ${mode.toString(8).padStart(3, "0")})`, `Run: chmod 600 "${path}"`);
  }
  return result("env-file", "PASS", `${path} exists and is owner-only (600)`);
}

function checkKey(env) {
  // Only the source is used. The key value never leaves readTypesafeKey's return object.
  const { source } = readTypesafeKey(env);
  if (source === "env") return { check: result("typesafe-key", "PASS", `${KEY_NAME}: present (env)`), source };
  if (source === "file") return { check: result("typesafe-key", "PASS", `${KEY_NAME}: present (file)`), source };
  if (source === "opt-out") return { check: result("typesafe-key", "PASS", `${KEY_NAME}: opted out (none); compliance runs plain checks only, without Jev`), source };
  const where = envFilePath(env);
  return {
    check: result("typesafe-key", "WARN", `${KEY_NAME}: missing (compliance runs plain checks only, without Jev)`,
      `Open ${where} in your editor and set ${KEY_NAME}=<your key> yourself, or ${KEY_NAME}=none to opt out. Until then each session offers the doctor once. Do not paste the key into chat.`),
    source: null,
  };
}

function checkTool(tool) {
  const bin = toolPath(tool.name);
  if (!bin) return result(`tool-${tool.name}`, "WARN", `${tool.name} not found on PATH`, tool.fix);
  const done = spawnSync(bin, ["--version"], { encoding: "utf8", timeout: 5000, windowsHide: true });
  if (done.error || done.status !== 0) return result(`tool-${tool.name}`, "WARN", `${tool.name} not found on PATH`, tool.fix);
  const first = String(done.stdout || "").split(/\r?\n/)[0].trim();
  return result(`tool-${tool.name}`, "PASS", first || `${tool.name} found`);
}

function claudeConfigDir(env) {
  return resolve(env.CLAUDE_CONFIG_DIR || join(homedir(), ".claude"));
}

function checkPlugins(env) {
  const path = join(claudeConfigDir(env), "plugins", "installed_plugins.json");
  let data;
  try {
    data = JSON.parse(readFileSync(path, "utf8"));
  } catch {
    return [result("plugins", "WARN", `could not verify required plugins (${path} not readable)`,
      `Make sure ${REQUIRED_PLUGINS.join(", ")} are installed and enabled alongside interstellar-coding.`)];
  }
  const ids = Object.keys(isObject(data?.plugins) ? data.plugins : isObject(data) ? data : {});
  const names = new Set(ids.map((id) => id.split("@")[0]));
  let enabled = null;
  try {
    const settings = JSON.parse(readFileSync(join(claudeConfigDir(env), "settings.json"), "utf8"));
    if (isObject(settings?.enabledPlugins)) enabled = settings.enabledPlugins;
  } catch {
    enabled = null;
  }
  return REQUIRED_PLUGINS.map((name) => {
    if (!names.has(name)) {
      return result(`plugin-${name}`, "FAIL", `${name} is not installed`, `Install it: /plugin install ${name} (same marketplace as interstellar-coding).`);
    }
    if (enabled) {
      const keys = Object.keys(enabled).filter((k) => k.split("@")[0] === name);
      if (keys.length && keys.every((k) => enabled[k] === false)) {
        return result(`plugin-${name}`, "FAIL", `${name} is installed but disabled`, `Enable it with /plugin, then restart the session.`);
      }
    }
    return result(`plugin-${name}`, "PASS", `${name} is installed`);
  });
}

function readConfigFile(path) {
  if (statSync(path).size > MAX_CONFIG_BYTES) throw new Error(`larger than ${MAX_CONFIG_BYTES} bytes`);
  return JSON.parse(readFileSync(path, "utf8"));
}

function checkProject(repo) {
  const root = resolve(repo);
  if (!existsSync(root) || !statSync(root).isDirectory()) {
    return result("project-config", "FAIL", `${root} is not a folder`, "Pass --repo with the repository root.");
  }
  const path = projectConfigPath(root, CONFIG_NAME);
  if (!path) {
    return result("project-config", "WARN", `no ${CONFIG_DIR}/${CONFIG_NAME} in ${root} (hooks run generic checks only)`,
      "Run /interstellar-coding:doctor inside the repository and answer the project questions.");
  }
  let cfg;
  try {
    cfg = readConfigFile(path);
  } catch (err) {
    return result("project-config", "FAIL", `${path} is not valid JSON (${err.message})`, "Rewrite it with the doctor: doctor.mjs project --write");
  }
  const errors = validateProjectConfig(cfg);
  if (errors.length) return result("project-config", "FAIL", `${path} is invalid: ${errors.join("; ")}`, "Fix the fields above or rewrite it with the doctor.");
  return result("project-config", "PASS", `${path} is valid (schema v1)`);
}

function runChecks(env, repo) {
  const checks = [checkNode(), checkDir("wasp-nest-home", waspNestHome(env)), checkDir("crew-home", crewHome(env)), checkEnvFile(env)];
  const key = checkKey(env);
  checks.push(key.check);
  for (const tool of OPTIONAL_TOOLS) checks.push(checkTool(tool));
  checks.push(...checkPlugins(env));
  if (repo) checks.push(checkProject(repo));
  return { ok: !checks.some((c) => c.status === "FAIL"), keySource: key.source, checks };
}

// ---------------------------------------------------------------------------
// Init
// ---------------------------------------------------------------------------

const ENV_TEMPLATE = [
  "# Interstellar Coding secrets. Owner-only file; never commit it, never paste it into chat.",
  "# Remove the leading # and put your TypeSafe key after the = sign.",
  `# ${KEY_NAME}=`,
  "",
].join("\n");

function pluginVersion() {
  try {
    return JSON.parse(readFileSync(join(PACK_ROOT, ".claude-plugin", "plugin.json"), "utf8")).version || null;
  } catch {
    return null;
  }
}

function initFiles(env) {
  const actions = [];
  for (const dir of [waspNestHome(env), crewHome(env)]) {
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true, mode: 0o700 });
      actions.push(`created ${dir}`);
    }
  }
  const path = envFilePath(env);
  if (!existsSync(path)) {
    mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
    try {
      writeFileSync(path, ENV_TEMPLATE, { flag: "wx", mode: 0o600 });
      if (!IS_WINDOWS) chmodSync(path, 0o600);
      actions.push(`created ${path} from the template`);
    } catch (err) {
      if (err.code !== "EEXIST") throw err;
    }
  } else {
    actions.push(`kept existing ${path} (never overwritten)`);
  }
  return actions;
}

function writeMarker(env, report) {
  const marker = { ok: report.ok, at: new Date().toISOString(), pluginVersion: pluginVersion(), keySource: report.keySource };
  const path = join(crewHome(env), MARKER_NAME);
  const tmp = `${path}.${process.pid}.tmp`;
  writeFileSync(tmp, `${JSON.stringify(marker, null, 2)}\n`);
  renameSync(tmp, path);
  return path;
}

// ---------------------------------------------------------------------------
// Project config write and show
// ---------------------------------------------------------------------------

function readInput(source) {
  if (!source || source === "-") return readFileSync(0, "utf8");
  return readFileSync(resolve(source), "utf8");
}

function projectCommand(args) {
  if (!args.repo) return fail("project needs --repo <path>");
  const root = resolve(args.repo);
  if (!existsSync(root) || !statSync(root).isDirectory()) return fail(`${root} is not a folder`);
  if (args.show) {
    const path = projectConfigPath(root, CONFIG_NAME);
    if (!path) {
      console.log(`No project config in ${root}. Run /interstellar-coding:doctor to create ${CONFIG_DIR}/${CONFIG_NAME}.`);
      return 0;
    }
    let cfg;
    try {
      cfg = readConfigFile(path);
    } catch (err) {
      return fail(`${path} is not valid JSON (${err.message})`);
    }
    const errors = validateProjectConfig(cfg);
    console.log(`# ${path}${errors.length ? ` (INVALID: ${errors.join("; ")})` : ""}`);
    console.log(JSON.stringify(cfg, null, 2));
    return errors.length ? 1 : 0;
  }
  if (!("write" in args)) return fail("project needs --show or --write <file|->");
  let cfg;
  try {
    cfg = JSON.parse(readInput(args.write === true ? "-" : args.write));
  } catch (err) {
    return fail(`could not read the config JSON (${err.message})`);
  }
  const errors = validateProjectConfig(cfg);
  if (errors.length) {
    console.error("Project config rejected:");
    for (const e of errors) console.error(`  - ${e}`);
    return 2;
  }
  const dir = join(root, CONFIG_DIR);
  mkdirSync(dir, { recursive: true });
  const path = join(dir, CONFIG_NAME);
  const tmp = `${path}.${process.pid}.tmp`;
  writeFileSync(tmp, `${JSON.stringify(cfg, null, 2)}\n`);
  renameSync(tmp, path);
  console.log(`Wrote ${path}. It holds no secrets; commit it with the repository.`);
  const legacy = join(root, ".tars", CONFIG_NAME);
  if (existsSync(legacy)) console.log(`Note: ${legacy} also exists; ${CONFIG_DIR}/${CONFIG_NAME} now takes precedence.`);
  return 0;
}

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------

function fail(message) {
  console.error(`doctor: ${message}`);
  return 2;
}

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--json" || a === "--show") args[a.slice(2)] = true;
    else if (a === "--repo" || a === "--write") {
      const next = argv[i + 1];
      if (next === undefined || (next.startsWith("--") && next !== "-")) args[a.slice(2)] = true;
      else args[a.slice(2)] = argv[++i];
    } else args._.push(a);
  }
  return args;
}

function printReport(report, args, extra = {}) {
  if (args.json) {
    console.log(JSON.stringify({ ...extra, ok: report.ok, keySource: report.keySource, checks: report.checks }, null, 2));
    return;
  }
  for (const line of extra.actions || []) console.log(`INIT  ${line}`);
  for (const c of report.checks) {
    console.log(`${c.status.padEnd(5)} ${c.id}: ${c.message}`);
    if (c.status !== "PASS" && c.fix) console.log(`      fix: ${c.fix}`);
  }
  const counts = ["PASS", "WARN", "FAIL"].map((s) => `${report.checks.filter((c) => c.status === s).length} ${s}`).join(", ");
  console.log(`${report.ok ? "OK" : "NOT OK"}: ${counts}`);
  if (extra.marker) console.log(`marker: ${extra.marker}`);
}

function main(argv) {
  const args = parseArgs(argv);
  const cmd = args._[0];
  const env = process.env;
  const repo = typeof args.repo === "string" ? args.repo : null;
  if (cmd === "check") {
    const report = runChecks(env, repo);
    printReport(report, args);
    return report.ok ? 0 : 1;
  }
  if (cmd === "init") {
    let actions;
    try {
      actions = initFiles(env);
    } catch (err) {
      return fail(`init could not create its files (${err.code || err.message})`);
    }
    const report = runChecks(env, repo);
    let marker = null;
    try {
      marker = writeMarker(env, report);
    } catch (err) {
      report.checks.push(result("marker", "FAIL", `could not write ${MARKER_NAME} (${err.code || err.message})`, "Make the crew folder writable and rerun."));
      report.ok = false;
    }
    printReport(report, args, { actions, marker });
    return report.ok ? 0 : 1;
  }
  if (cmd === "project") return projectCommand(args);
  console.error("usage: doctor.mjs check [--json] [--repo <path>] | init [--json] [--repo <path>] | project --repo <path> (--write <file|-> | --show)");
  return 2;
}

process.exitCode = main(process.argv.slice(2));
