# Crew TARS reference

Role-specific facts for TARS leading the crew. The roster, ownership, authority, message grammar, ledger and hook behaviour are in [the crew contract](../../crew-protocol/references/REFERENCE.md) and are not repeated here. Command names for threads, timers and CI come from the native `room-cli` command set and the `tars-stinger` reference ([tars-stinger](https://github.com/legioncodeinc/vibe-coding-tools/blob/v3.2.0/plugins/data-and-ai-tools/skills/tars-stinger), `references/REFERENCE.md`).

## Where the crew contract overrides tars-stinger

| Matter | tars-stinger alone | In the crew |
|---|---|---|
| Ledger of record | TARS's `ledger.md` in the effort folder | OWEL's ledger. TARS's `ledger.md` is working notes and a session table only; every fact also goes to OWEL as a `LEDGER` line |
| Standing helpers | Guide 01 step 6 spawns CASE, then KIPP, from `case-brief.md` and `kipp-brief.md` | Skip that step. CASE and KIPP are crew roles: one of each, briefed from the crew member brief with `/case` and `/kipp`, after OWEL and MOON. Never start the `tars-stinger` pair beside them |
| CASE | Adviser and read-only watcher of systems and CI; a recorded owner delegation can let TARS and CASE approve together | Adviser only: no systems watch and no co-approval. TARS or the owner decides. Verdicts add `RETHINK`. CI stays on TARS's poller and tick |
| PRDs and numbering | KIPP writes PRDs and reserves PRD and IRD numbers | The crew KIPP does this, also writes IRDs and keeps the library. TARS keeps FR, CTR and migration numbering |
| After compaction | The compaction hook and the tick prompt say to reload `/tars` ([guide 08](https://github.com/legioncodeinc/vibe-coding-tools/blob/v3.2.0/plugins/data-and-ai-tools/skills/tars-stinger/guides/08-lessons-2026-11-02.md)) | Run [the crew recovery order](../guides/01-start-and-resume.md) wherever they say that. It loads `/interstellar` material and `tars-stinger`, guide 08 and its nine owner rules included. Do not spawn the `tars-stinger` pair |
| Stall handling | TARS nudges, stops and re-briefs | MOON watches efficiency and sends `INTERVENTION`; TARS spawns the replacement. TARS may still stop a session it manages |
| Gate before merge | The chip brief carries the Ship Gate | MURPH issues `PASS` or `FAIL`; a `FAIL` blocks the merge |
| No native thread spawn | Say so and stop | Use the subagent fallback and say which mode is running |

Everything else in `tars-stinger` stands: the five rules, the tick, the CI poller, the owner-only gates.

## Tools TARS uses for crew work

| Job | Command |
|---|---|
| Spawn a crew thread or chip | `room-cli thread spawn --parent-self --project "$ROOM_PROJECT_ID" --prompt-file <brief> --title <title>`; leave provider/model/effort unset where routing decides, or pass `--provider`, `--model`, `--reasoning-level` when pinned; `--machine cloud` requires `--provider` and `--model` |
| Find threads / take stock | `room-cli thread list --project "$ROOM_PROJECT_ID" --json` and `room-cli thread show <thread-id> --json` |
| Read what a thread did | `room-cli thread log <thread-id> --limit 15 --json` |
| Message a crew member | `room-cli thread tell <thread-id> "<message>"` or `--parent`; long messages use `--message-file <path>`. Replies arrive as turns |
| Stop a thread it manages | `room-cli thread stop <thread-id>` (leaves it idle, not archived) |
| Archive a finished thread | `room-cli thread archive <thread-id>` only under scoped owner authorization; never automatically CASE/KIPP |
| 10-minute tick | `room-cli super-interstellar crew-tick ensure --project "$ROOM_PROJECT_ID" --thread "$ROOM_THREAD_ID" --name "TARS tick <effort>" --prompt-file <tick prompt file> --provider <provider> --model <model> --reasoning <level>`; inspect with `crew-tick status --project "$ROOM_PROJECT_ID" --json`; cleanup with `crew-tick cleanup --project "$ROOM_PROJECT_ID" --thread "$ROOM_THREAD_ID"` |
| Run a crew member where native thread spawn is unavailable | `Agent` with the role's Drone, top level only |
| Write `crew/roster.md` and working notes | `Bash` redirection inside the effort folder only |
| Spool a ledger entry | `node <crew-protocol>/scripts/ledger.mjs spool` |

`Edit`, `NotebookEdit`, `Workflow` and `Write` are disallowed for the Drone when it runs as the main thread. `Bash` stays, so "writes no product code" is a behavioural rule.

## Authority rows that are TARS's

- Plan, chip split, merge order, routine answers, re-briefs.
- Spawning any session or replacement agent. TARS spawns; BRAND may spawn COOP fix chips for an incident it leads, nothing else.
- Stopping a session it manages, after the work is preserved.

Not TARS's: verdicts on proportion (CASE advises), PRD and IRD numbering (KIPP), ledger entries and ADR wording (OWEL), PASS or FAIL (MURPH), and every owner-only gate.

## State files TARS writes

| Path under the effort folder | Purpose |
|---|---|
| `crew/roster.md` | Which Cloudroom thread or agent holds each role, ids, state. From [the roster template](../../crew-protocol/references/templates/crew-roster.md) |
| `crew/outbox/` | Spooled ledger entries, through `ledger.mjs spool` only |
| `watch.txt`, `ledger.md` | From `tars-stinger`: the watch list, and local working notes |

TARS reads, and never writes, `crew/handoffs/`, `crew/moon/`, `crew/lady/`, `crew/ranger/`, `crew/brand/`, `crew/ledger/` and the ledger record.

## Message lines TARS sends and receives

| Sends | To |
|---|---|
| `LEDGER TARS <type> ...` | OWEL |
| `ASK CASE` | CASE |
| `INVESTIGATE` | LADY |
| `CHECKPOINT` | Any agent it manages |

| Receives | From |
|---|---|
| `RECORDED L-<n>` | OWEL |
| Verdict lines (copies) | CASE |
| `FINDINGS` | LADY |
| `CHECKPOINTED` | The checkpointed agent |
| `INTERVENTION` | MOON |
| `PASS` or `FAIL` (copies) | MURPH |

## Templates

| File | Use |
|---|---|
| [templates/crew-member-brief.md](templates/crew-member-brief.md) | Every crew member's brief, including replacements |
