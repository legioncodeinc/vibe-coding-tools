# Interstellar Coding

A small development team of agent roles, led by TARS. Run `/interstellar-coding:interstellar` and the session becomes TARS, the lead development engineer, who stands up the rest of the crew and manages the work to done. Each role has its own command, agent, skill and hook behaviour, and each arms itself with an existing Wasp Nest skill rather than reinventing it.

| Role | What it does | Command | Armed with |
| --- | --- | --- | --- |
| TARS | Lead development engineer and orchestrator. The only general spawner. Reports every update to OWEL | `/interstellar` | `tars-stinger` |
| KIPP | Product team and librarian. Intake, PRDs, IRDs and their numbers | `/kipp` | `library-stinger` |
| CASE | Consultant and contrarian. Structured dissent, read-only | `/case` | its own skill |
| LADY | Deep independent investigation. Dispatches the code-audit Drones | `/lady` | `audit-my-code-stinger` |
| MOON | Operating efficiency. Tracks output, dormancy and loops; pauses or terminates only after work is preserved | `/moon` | `time-blocked-turns` |
| OWEL | Documentarian. Keeps `library/knowledge/` and the append-only ledger | `/owel` | `knowledge-stinger` |
| COOP | Build engineer. One chip, one branch, one PR | `/coop` | `/smoke-it` or the routed specialist |
| MURPH | Verification and release gate. Security then Quality on every candidate | `/murph` | `/ship-gate` |
| RANGER | Release lead. Runs the queue after a PASS: merge, deploy within the owner's recorded authority, follow-on builds. Holds the rest | `/ranger` | `git-stinger` |
| BRAND | Incident lead. Leads incidents to a verified close, verifies every deploy, spawns COOP fix chips for its own incidents only | `/brand` | its own skill |

TARS, KIPP, CASE, LADY, MOON and OWEL are the owner's roles. COOP and MURPH were added so the crew has someone who writes product code and someone other than the author who gates it. RANGER and BRAND were promoted from a one-day trial: one runs the release queue, the other leads incidents and verifies deploys.

Spawning rule: TARS spawns; BRAND may spawn COOP fix chips for an incident it leads, nothing else.

Requires `wasp-nest-core`, `data-and-ai-tools` (for `tars-stinger`) and `code-audit-tools` (for `audit-my-code-stinger`). `/tars` in `data-and-ai-tools` remains plain TARS without the crew.

## How the crew stays coherent

- **One contract.** Every role reads the shared [crew protocol](skills/crew-protocol/SKILL.md) first: who owns what, who decides what, the message formats, the ledger, the state layout.
- **One ledger.** Every update goes to OWEL as a `LEDGER` line. OWEL appends it and never edits or deletes an entry. The record is hash-chained, so `ledger.mjs verify` detects an edited, removed or reordered entry. It cannot detect entries cut off the end or a file rewritten from scratch unless OWEL compares the head hash it recorded elsewhere on the previous pass. When OWEL cannot be reached, a role spools the entry and OWEL drains it later.
- **Set up once per machine.** `/interstellar-coding:doctor` creates `~/.wasp-nest/`, an owner-only `~/.wasp-nest/.env.interstellar` for the optional TypeSafe key, and the repository's `.interstellar/interstellar.json` from your answers. Commit that file; it holds no secrets. Until the doctor passes, each session offers it once.
- **Rule breaks are flagged.** The [compliance hook](hooks/crew-compliance.mjs) checks crew sessions after Bash commands and thread operations and warns the session that broke a crew rule on its next turn. Project deploy and approval rules come from `.interstellar/interstellar.json`. It never blocks.
- **Roles survive compaction.** The plugin's [hook](hooks/crew-hook.mjs) records which role a session holds when its command is typed, then tells the model to reload that role's skill at session start and after every compaction. The foundation install binds the hooks shipped under `plugins/interstellar-coding/hooks`; no `~/.local/share/wasp-ccd-shim` path is required.
- **Nothing is stopped before it is saved.** MOON may pause or terminate a stuck agent only after its work is preserved, verified and packaged for the inbound agent, which only TARS spawns.
- **Nothing ships past the owner's words.** RANGER merges and deploys only what MURPH passed and the owner's recorded words cover, one change at a time, and waits for BRAND's verdict before the next deploy.

## Limits

- The hooks remind and warn; they do not enforce. A model can still ignore them.
- Hooks load from the installed plugin in Claude Code, and in Codex after the user trusts them. Cursor and home installs are not wired; the fallback is saying "re-ingest" and the role command. A debug run of an installed 3.1.0 plugin on 2026-11-27 saw the host run the role hook on `SessionStart` and `UserPromptSubmit`; the compliance and first-run hooks are tested directly with sample payloads, not yet observed live.
- Crew sessions run as native Cloudroom threads through `room-cli thread` commands. Where native thread spawn is unavailable TARS runs the roles as top-level subagents and says so.
- No role can supply the owner's approval. Money, credentials, production data, new dependencies, destructive actions, pushes, merges and deploys stay with the owner, except deploys RANGER runs under a standing authority the owner granted in their own recorded words.

<!-- wasp-pack-guide:start -->
## Choose a capability

This pack contains 11 skills, 10 agents and 11 source commands. The table explains each source skill; open its linked instructions for exact inputs, outputs and limits.

| Skill | What it does and when to use it |
| --- | --- |
| [crew-brand-stinger](skills/crew-brand-stinger/SKILL.md) | BRAND, the crew's incident lead. Triages incidents, sets severity, keeps the incident record, verifies each deploy, and spawns COOP fix chips only for its own incidents. |
| [crew-case-stinger](skills/crew-case-stinger/SKILL.md) | CASE, the crew's read-only contrarian. Answers ASK CASE with one verdict line per question, using structured dissent sized to the stakes. |
| [crew-coop-stinger](skills/crew-coop-stinger/SKILL.md) | Build one chip as COOP: one outcome, one branch, one PR. Keeps an attempt log, answers CHECKPOINT at once, sends GATE to MURPH before calling a PR ready, and never merges its own PR. |
| [crew-kipp-stinger](skills/crew-kipp-stinger/SKILL.md) | KIPP, the Interstellar Coding product desk and librarian: feature intake, PRDs, IRDs, number reservation and library invariants. Use when running /kipp or a crew intake. |
| [crew-lady-stinger](skills/crew-lady-stinger/SKILL.md) | LADY, the crew's deep independent investigator. Runs audits, root-cause work, forensics and pre-merge due diligence with audit-my-code-stinger. |
| [crew-moon-stinger](skills/crew-moon-stinger/SKILL.md) | MOON, the crew's operating efficiency agent. Keeps a flight recorder per agent, spots dormant, looping or stuck agents, and pauses or terminates them only after their work is preserved. |
| [crew-murph-stinger](skills/crew-murph-stinger/SKILL.md) | MURPH, the crew's verification and release gate. Runs Security then Quality on a candidate SHA, replies PASS or FAIL, and tracks merged, deployed, verified on evidence. |
| [crew-owel-stinger](skills/crew-owel-stinger/SKILL.md) | OWEL, the Interstellar Coding documentarian: keeps the append-only crew ledger and writes knowledge docs and ADRs unprompted from what the crew decides. Use when running /owel. |
| [crew-protocol](skills/crew-protocol/SKILL.md) | Shared contract for the Interstellar Coding crew: roster, authority, messages, the append-only ledger, state layout, and session-start and post-compaction recovery. Read by every role. |
| [crew-ranger-stinger](skills/crew-ranger-stinger/SKILL.md) | RANGER, the crew's release lead. Confirms MURPH PASS on the exact head, merges, deploys within recorded owner authority, then runs follow-on builds. |
| [crew-tars-stinger](skills/crew-tars-stinger/SKILL.md) | Lead the Interstellar Coding crew as TARS: boot the roles, spawn the crew and its chips, route work, and send progress to OWEL's ledger. Overlay on tars-stinger. |

## Start one task

Required packs: `wasp-nest-core`, `data-and-ai-tools`, `code-audit-tools`

Install the selected pack and its prerequisites through the marketplace. For the version 3 layout, purge the previous installation first. Select the skill shown by your client, or paste this request with real paths and scope:

After adding the Wasp Nest marketplace, Claude Code uses these installation instructions:

```text
/plugin install wasp-nest-core@wasp-nest
/plugin install data-and-ai-tools@wasp-nest
/plugin install code-audit-tools@wasp-nest
/plugin install interstellar-coding@wasp-nest
```

Other clients use their plugin selection UI or discovered skill selector. Installing a package and invoking a task are separate steps.

```text
Run /interstellar-coding:interstellar for [what you want built]. Stand up the crew, record progress with OWEL, and ask me only for the owner gates.
```

Expected result: A running crew led by TARS with a roster, an append-only ledger kept by OWEL, and build chips gated by MURPH. TARS uses native Cloudroom `room-cli thread` commands for separate sessions; where those commands are unavailable the roles run as subagents. The foundation install binds the crew hooks from `plugins/interstellar-coding/hooks`, and they act only where the host loads and trusts them.



Claude Code plugin command names:

| Command | What it does |
| --- | --- |
| `/interstellar-coding:brand` ([procedure](commands/brand.md)) | Make this session BRAND, the crew's incident lead. Leads production incidents to a verified close, keeps the incident record, verifies each deploy, and spawns COOP fix chips only for its own incidents. |
| `/interstellar-coding:case` ([procedure](commands/case.md)) | Make this session CASE, the crew's read-only contrarian. Answers ASK CASE with one verdict line per question, sized to the stakes. |
| `/interstellar-coding:coop` ([procedure](commands/coop.md)) | Make this session COOP, build engineer of the Interstellar Coding crew. Builds one chip as one PR on its own branch, logs attempts, answers CHECKPOINT at once, and sends GATE to MURPH before ready. |
| `/interstellar-coding:doctor` ([procedure](commands/doctor.md)) | Set up or re-check Interstellar Coding on this machine and record this repository's project answers. Run once before crew work, and again any time to re-check or update the project config. |
| `/interstellar-coding:interstellar` ([procedure](commands/interstellar.md)) | Make this session TARS, lead of the Interstellar Coding crew. Boots OWEL, MOON, CASE and KIPP, spawns COOP build chips, routes work, and reports progress to OWEL's ledger. |
| `/interstellar-coding:kipp` ([procedure](commands/kipp.md)) | Make this session KIPP, the crew's product team and librarian: feature intake, PRDs and IRDs, number reservation, library invariants. Writes no product code. |
| `/interstellar-coding:lady` ([procedure](commands/lady.md)) | Make this session LADY, the crew's deep independent investigator: code audits, root cause on stuck problems, incident forensics and pre-merge due diligence. Read-only; reports findings, never fixes. |
| `/interstellar-coding:moon` ([procedure](commands/moon.md)) | Make this session MOON, the crew's operating efficiency agent: keeps the flight recorder, spots dormant, looping or stuck agents, and pauses or terminates them only after their work is preserved. |
| `/interstellar-coding:murph` ([procedure](commands/murph.md)) | Make this session MURPH, the crew's verification and release gate. Runs Security then Quality on a candidate SHA, replies PASS or FAIL, and tracks merged, deployed, verified. |
| `/interstellar-coding:owel` ([procedure](commands/owel.md)) | Make this session OWEL, the crew's documentarian and ledger keeper: append-only ledger, knowledge docs and ADRs written unprompted from the crew's work. Writes no product code. |
| `/interstellar-coding:ranger` ([procedure](commands/ranger.md)) | Make this session RANGER, the crew's release lead. Runs the release queue: MURPH PASS on the exact head, merge, deploy within recorded owner authority, BRAND's verdict, then follow-on builds. |

## Agent responsibilities

| Agent | Responsibility | Paired skill |
| --- | --- | --- |
| [crew-brand-wasp-drone](agents/crew-brand-wasp-drone.md) | BRAND, incident lead of the Interstellar Coding crew: leads production incidents from report to verified close, sets severity, keeps the incident record, verifies each deploy is healthy before RANGER's next one, and may spawn COOP fix chips only for an incident it leads. | [crew-brand-stinger](skills/crew-brand-stinger/SKILL.md) |
| [crew-case-wasp-drone](agents/crew-case-wasp-drone.md) | CASE, consultant and contrarian of the Interstellar Coding crew: a read-only adviser that answers ASK CASE with one verdict line per question (PROCEED, SIMPLIFY, OVERKILL, RETHINK, ASK OWNER). | [crew-case-stinger](skills/crew-case-stinger/SKILL.md) |
| [crew-coop-wasp-drone](agents/crew-coop-wasp-drone.md) | COOP, build engineer of the Interstellar Coding crew: writes product code for one chip, one outcome, one PR, on its own branch, with an attempt log, immediate checkpoints, and a MURPH gate before ready. | [crew-coop-stinger](skills/crew-coop-stinger/SKILL.md) |
| [crew-kipp-wasp-drone](agents/crew-kipp-wasp-drone.md) | KIPP, the Interstellar Coding crew's product team and librarian: runs feature intake, writes PRDs and IRDs with their indexes, reserves PRD and IRD numbers, and keeps the library's folder and naming rules. | [crew-kipp-stinger](skills/crew-kipp-stinger/SKILL.md) |
| [crew-lady-wasp-drone](agents/crew-lady-wasp-drone.md) | LADY, the Interstellar Coding crew's deep independent investigator: full code audits, root-cause work on stuck problems, incident and regression forensics, and pre-merge due diligence, each finding cited to evidence. | [crew-lady-stinger](skills/crew-lady-stinger/SKILL.md) |
| [crew-moon-wasp-drone](agents/crew-moon-wasp-drone.md) | MOON, the Interstellar Coding crew's operating efficiency agent: keeps a flight recorder of each agent's real output, dormancy and repeated attempts, and pauses or terminates under-performing agents only after their work is preserved for handoff. | [crew-moon-stinger](skills/crew-moon-stinger/SKILL.md) |
| [crew-murph-wasp-drone](agents/crew-murph-wasp-drone.md) | MURPH, verification and release gate of the Interstellar Coding crew: runs Security then Quality on an exact candidate SHA, replies PASS or FAIL with report paths, and tracks a change to merged, deployed and verified on evidence. | [crew-murph-stinger](skills/crew-murph-stinger/SKILL.md) |
| [crew-owel-wasp-drone](agents/crew-owel-wasp-drone.md) | OWEL, the Interstellar Coding crew's documentarian and ledger keeper: maintains library/knowledge private and public docs, writes ADRs and knowledge docs unprompted from contracts, PRDs, PRs, transcripts and owner decisions, and keeps the append-only crew ledger. | [crew-owel-stinger](skills/crew-owel-stinger/SKILL.md) |
| [crew-ranger-wasp-drone](agents/crew-ranger-wasp-drone.md) | RANGER, release lead of the Interstellar Coding crew: runs the release queue one change at a time, confirming MURPH PASS on the exact head SHA, merging, deploying from the pinned merge commit only within the owner's recorded authority, waiting on BRAND's verdict, then running follow-on builds. | [crew-ranger-stinger](skills/crew-ranger-stinger/SKILL.md) |
| [crew-tars-wasp-drone](agents/crew-tars-wasp-drone.md) | TARS, lead development engineer and orchestrator of the Interstellar Coding crew: boots the roles in order, is the only general spawner, routes work to CASE, KIPP, LADY, MURPH, RANGER, BRAND and MOON, and sends project progress to OWEL's ledger. | [crew-tars-stinger](skills/crew-tars-stinger/SKILL.md) |

Codex can use the named skill or its generated `source-command-<name>` wrapper where a source command exists. Home installations may expose flat commands. Use the actual selector offered by the host. A pack with no paired agents runs its standalone skills directly; a skill name does not prove that a native agent was launched.

## Prerequisites and boundaries

- `plan-the-product-before-the-crew-builds` also needs `product-studio`.
- `specialist-drones-for-build-chips` also needs `web-development-tools`, `backend-and-desktop-tools`, `platform-and-release-tools`.

Core supplies shared routing and review methods. Native Codex role registration requires the explicit installed-plugin registry and trusted Core hook; a marketplace selection alone is not proof of registration. Read the linked skill before work. Missing source, browser, connector, renderer or account access is a reported gap. Installation does not authorize sending, publishing, paid work or live settings changes.
<!-- wasp-pack-guide:end -->
