---
description: "Set up or re-check Interstellar Coding on this machine and record this repository's project answers. Run once before crew work, and again any time to re-check or update the project config."
argument-hint: "[optional: update project answers]"
---

# /doctor - Interstellar Coding setup and health check

You run the doctor and explain it. You never read, print or ask for the TypeSafe key.

## Mandatory process

1. Run `node "${CLAUDE_PLUGIN_ROOT}/scripts/doctor.mjs" init` (from a source checkout, run [the doctor script](../scripts/doctor.mjs) with `init`). Inside a git repository, add `--repo <repository root>` so the project config is checked too. `init` creates `~/.wasp-nest/`, the crew folder and an owner-only `~/.wasp-nest/.env.interstellar` template when they are missing, never overwrites an existing file, runs every check, and writes the `doctor.json` marker that stops the first-run reminder.
2. Explain each line in plain language: what PASS, WARN or FAIL means for this user and the one fix for each WARN or FAIL. A FAIL blocks crew work until fixed; a WARN does not.
3. If the TypeSafe key is missing, tell the user to open `~/.wasp-nest/.env.interstellar` in their own editor (on Windows `%USERPROFILE%\.wasp-nest\.env.interstellar`), remove the `#` in front of `TYPESAFE_API_KEY=` and put their key after the `=` sign, or set the `TYPESAFE_API_KEY` environment variable instead. Without the key the compliance hook still runs its plain checks; only the Jev judgment questions are skipped. Until a key is set, each new session offers the doctor once. A user who does not want TypeSafe can set `TYPESAFE_API_KEY=none` to opt out; that stops the reminder and the doctor reports the key check as passed (opted out).
4. Never ask the user to paste the key into chat, never read, open, cat, grep or print that file, and never put the key on a command line. If the user pastes a key anyway, do not repeat it; tell them to rotate it and to store the new one in the file themselves.
5. If the working folder is inside a git repository, run `node "${CLAUDE_PLUGIN_ROOT}/scripts/doctor.mjs" project --repo <root> --show`. If a valid config exists and `$ARGUMENTS` does not ask to update it, report it in two lines and stop here.
6. Otherwise ask the owner the project questions, using AskUserQuestion where the host has it and one plain message where it does not:
   - Does this project deploy to production? If yes: which commands deploy (for example `wrangler deploy`, `vercel --prod`, `./deploy.sh`) and what marks a production target (for example `--env production`, `prd`)?
   - Which actions always need the owner's own yes (for example production secret changes, database drops)?
   - Where is the crew ledger (default `library/knowledge/private/ledger/ledger.jsonl`)?
   - Where do effort folders live (default `.tars`)?
   - Should the compliance hook use Jev, the TypeSafe judgment questions (default on when a key is present)?
7. Turn the answers into a schema v1 object exactly as [the project config contract](../skills/crew-protocol/references/PROJECT-CONFIG.md) defines it. Write each deploy command, production marker and approval action as a JavaScript regex source string. Omit `compliance.deploy` when the project has no production deploy. Put no secrets in it.
8. Write it with `node "${CLAUDE_PLUGIN_ROOT}/scripts/doctor.mjs" project --repo <root> --write -` and pass the JSON on stdin. If the doctor rejects a field (unknown key, bad regex, path outside the repository), fix that field and write again; two rejections of the same field means ask the owner.
9. Tell the user to commit `.interstellar/interstellar.json`: it holds no secrets and lets every crew session in this repository read the same rules. Do not commit it yourself unless the task authorizes a commit.
10. Report in a few lines: checks passed, warnings and failures with their fixes, whether the key is present (env or file) or missing, and the project config path.

## Arguments

`$ARGUMENTS` is optional. With none, the doctor re-checks the machine and asks the project questions only when the repository has no valid config. `update project answers` (or similar) re-asks the questions and rewrites the config.

Ship Gate removed: the doctor writes local setup files and one project config, and commits no product code.
