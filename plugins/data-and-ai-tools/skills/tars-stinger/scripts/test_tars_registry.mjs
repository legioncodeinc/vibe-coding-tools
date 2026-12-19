import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { mkdtempSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"

const script = resolve(fileURLToPath(new URL("./tars-registry.mjs", import.meta.url)))

function register(env, extra = []) {
  const dir = mkdtempSync(join(tmpdir(), "tars-registry-"))
  const state = join(dir, "state")
  const registry = join(dir, "registry")
  const { mkdirSync } = process.getBuiltinModule("node:fs")
  mkdirSync(state)
  const result = spawnSync(process.execPath, [script, "register", state, ...extra], {
    env: { ...process.env, WASP_TARS_DIR: registry, ...env },
    encoding: "utf8",
  })
  assert.equal(result.status, 0, result.stderr)
  const doc = JSON.parse(readFileSync(join(registry, "active.json"), "utf8"))
  return { dir, doc }
}

test("tars-registry prefers CLAUDE_CODE_SESSION_ID over ROOM_THREAD_ID", () => {
  const { dir, doc } = register({ CLAUDE_CODE_SESSION_ID: "claude_xyz", ROOM_THREAD_ID: "thr_abc" })
  try {
    assert.ok(doc.sessions.claude_xyz)
    assert.equal(doc.sessions.thr_abc, undefined)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test("tars-registry falls back to ROOM_THREAD_ID when CLAUDE_CODE_SESSION_ID is absent", () => {
  const env = { ROOM_THREAD_ID: "thr_abc" }
  const original = process.env.CLAUDE_CODE_SESSION_ID
  delete process.env.CLAUDE_CODE_SESSION_ID
  let result
  try {
    result = register(env)
    assert.ok(result.doc.sessions.thr_abc)
  } finally {
    if (original !== undefined) process.env.CLAUDE_CODE_SESSION_ID = original
    if (result) rmSync(result.dir, { recursive: true, force: true })
  }
})

test("tars-registry --session overrides both env ids", () => {
  const { dir, doc } = register({ CLAUDE_CODE_SESSION_ID: "claude_xyz", ROOM_THREAD_ID: "thr_abc" }, ["--session", "thr_explicit"])
  try {
    assert.ok(doc.sessions.thr_explicit)
    assert.equal(doc.sessions.claude_xyz, undefined)
    assert.equal(doc.sessions.thr_abc, undefined)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})
