#!/usr/bin/env node
// Interstellar Coding first-run nudge (SessionStart). Node standard library only.
// If the doctor has not passed on this machine, or the TypeSafe key is neither set nor opted out
// (TYPESAFE_API_KEY=none), ask the model to offer /interstellar-coding:doctor once.
// Prints nothing when the marker says ok. Never blocks, never touches the network, always exits 0.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { crewHome, keyConfigured } from "./lib/interstellar-env.mjs";

const NUDGE = [
  "Interstellar Coding is not initialized on this machine (no passing doctor run).",
  "Before any crew work, offer the user /interstellar-coding:doctor once: it creates ~/.wasp-nest, checks Node, Git, the required plugins and the TypeSafe key, and records this repository's project answers.",
  "If the user declines, do not offer it again this session. Never ask the user to paste the TypeSafe key into chat.",
].join(" ");

const KEY_NUDGE = [
  "Interstellar Coding: the TypeSafe key is not set on this machine, so the crew compliance hook runs plain checks only, without Jev.",
  "Offer the user /interstellar-coding:doctor once: it shows where ~/.wasp-nest/.env.interstellar is so they can set TYPESAFE_API_KEY themselves in their editor, or set TYPESAFE_API_KEY=none to opt out and stop this reminder.",
  "If the user declines, do not offer it again this session. Never ask the user to paste the key into chat and never read that file.",
].join(" ");

function initialized() {
  try {
    const marker = JSON.parse(readFileSync(join(crewHome(), "doctor.json"), "utf8"));
    return marker !== null && typeof marker === "object" && marker.ok === true;
  } catch {
    return false;
  }
}

try {
  const context = !initialized() ? NUDGE : !keyConfigured() ? KEY_NUDGE : "";
  if (context) {
    process.stdout.write(`${JSON.stringify({ hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: context } })}\n`);
  }
} catch {
  // A nudge is optional; never fail the session over it.
}
process.exitCode = 0;
