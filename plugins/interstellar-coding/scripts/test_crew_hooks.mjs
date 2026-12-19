import assert from "node:assert/strict"
import { mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import test from "node:test"
import { bashFacts } from "../hooks/crew-compliance.mjs"

const context = { rules: { asks: [], deploy: null }, repoRoot: process.cwd() }

test("bashFacts parses native room-cli thread spawn with title, prompt file and model", () => {
  const dir = mkdtempSync(join(tmpdir(), "crew-hook-"))
  try {
    const prompt = join(dir, "brief.md")
    writeFileSync(prompt, "Fix the flaky test\n", "utf8")
    const cmd = `room-cli thread spawn --parent-self --project proj_demo --title "COOP fix" --prompt-file "${prompt}" --model openrouter/~deepseek/deepseek-flash-latest`
    const facts = bashFacts(context, cmd, dir)
    assert.equal(facts.length, 1)
    assert.equal(facts[0].kind, "spawn")
    assert.equal(facts[0].title, "COOP fix")
    assert.equal(facts[0].prompt, "Fix the flaky test\n")
    assert.equal(facts[0].seg, cmd)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test("bashFacts parses native room-cli thread tell inline and --parent message files", () => {
  const dir = mkdtempSync(join(tmpdir(), "crew-hook-"))
  try {
    const inline = bashFacts(context, 'room-cli thread tell thr_coop1 "ASK CASE | PRD-001 | proceed?"', dir)
    assert.equal(inline.length, 1)
    assert.equal(inline[0].kind, "tell")
    assert.equal(inline[0].target, "thr_coop1")
    assert.equal(inline[0].parent, false)
    assert.equal(inline[0].message, "ASK CASE | PRD-001 | proceed?")

    const messageFile = join(dir, "message.md")
    writeFileSync(messageFile, "CHECKPOINT | effort | reason: stuck | save now\n", "utf8")
    const parent = bashFacts(context, `room-cli thread tell --parent --message-file "${messageFile}"`, dir)
    assert.equal(parent.length, 1)
    assert.equal(parent[0].kind, "tell")
    assert.equal(parent[0].target, null)
    assert.equal(parent[0].parent, true)
    assert.equal(parent[0].message, "CHECKPOINT | effort | reason: stuck | save now\n")
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test("bashFacts ignores unrelated room-cli thread commands", () => {
  assert.deepEqual(bashFacts(context, 'room-cli thread list --project proj_demo --json', process.cwd()), [])
  assert.deepEqual(bashFacts(context, 'room-cli thread show thr_coop1 --json', process.cwd()), [])
  assert.deepEqual(bashFacts(context, 'git status --short', process.cwd()), [])
})
