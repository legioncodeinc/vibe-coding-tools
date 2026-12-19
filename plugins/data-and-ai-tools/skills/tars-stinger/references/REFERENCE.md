# TARS reference

Load when you need the exact native command for a job, the authority table, or the state layout. Historical mechanism evidence cites `research/distilled-tars.md` sections (D1 to D7); where that research names retired desktop tools, the native `room-cli` command surface below is current.

## Tool map (native Cloudroom CLI)

No deferred-tool loading step is required. Check `room-cli thread --help`, `room-cli loop --help` and `room-cli super-interstellar --help` at start.

| Job | Command | Notes |
|---|---|---|
| Spawn a thread or chip | `room-cli thread spawn --parent-self --project "$ROOM_PROJECT_ID" --prompt-file <brief> --title <title>` | Leave `--provider`, `--model` and `--reasoning-level` unset where Super Interstellar `message.dispatch` routing decides. Pass exact `--provider`, `--model` and `--reasoning-level` when the owner or task pins them; `--machine cloud` requires `--provider` and `--model`. Returns the new thread id (D1) |
| Withdraw an unauthorized proposal | Do not spawn it | Native spawn creates immediately; record `PROPOSED` in the ledger and ask the owner instead of spawning unapproved work |
| Register for compaction survival | `node scripts/tars-registry.mjs register <state-folder>`, `unregister`, `show` | At start and after any new thread id; unregister at close-out (`../guides/08-lessons-2026-11-02.md`) |
| Find threads | `room-cli thread list --project "$ROOM_PROJECT_ID" --json` | Filter with `--parent-thread <id>`, `--status <status>` or `--all`; match new threads by title or parent (D1, G2) |
| TARS thread id (for briefs) | `$ROOM_THREAD_ID` or `room-cli thread show --self --json` | Native thread id (`thr_...`) |
| Read what a thread did | `room-cli thread log <thread-id> --limit 15 --json` or `--format minimal` | The source of truth for progress (D2) |
| Talk to a thread | `room-cli thread tell <thread-id> "<message>"` | One batched message per event; `room-cli thread tell --parent "<message>"` replies to the parent thread; `--message-file <path>` for long messages. Replies arrive as turns (D2) |
| Receive replies and PR activity | Read replies as turns and `room-cli thread show <thread-id> --json` | There is no separate notifications call; recheck with `thread list/show/log` (D2) |
| Stop a thread | `room-cli thread stop <thread-id>` | Stops work, leaves the thread idle and unarchived (D2) |
| Archive a finished thread | `room-cli thread archive <thread-id> --json` | Scoped owner authorization and host approval controls; never automatically CASE/KIPP |
| 10-minute tick | `room-cli super-interstellar crew-tick ensure --project "$ROOM_PROJECT_ID" --thread "$ROOM_THREAD_ID" --name "TARS tick <effort>" --prompt-file <tick prompt file> --provider <provider> --model <model> --reasoning <level>` | Super Interstellar plugin owns the Loop lifecycle, stores only loop metadata (never prompt content), and validates the prompt file as a regular non-symlink file at most 64KB. Inspect with `crew-tick status --project "$ROOM_PROJECT_ID" --json`; clean up only TARS's own loops with `crew-tick cleanup --project "$ROOM_PROJECT_ID" --thread "$ROOM_THREAD_ID"` (D3) |
| One-minute CI poll | `room-cli loop create --project "$ROOM_PROJECT_ID" --name "TARS CI poll <effort>" --every 1m --script-file <absolute path to scripts/ci-poll.sh> --env-json '{"TARS_CI_STATE_DIR":"<state-folder>","IGNORE_CHECKS":"<regex>","REQUIRED_CHECK":"<check>"}'` | One native Loop; the script runs one pass per minute, prints only state changes and exits. No 30-minute re-arm. List with `room-cli loop list --project "$ROOM_PROJECT_ID" --json`; pause with `room-cli loop pause <loopId> --project "$ROOM_PROJECT_ID"` or delete with `room-cli loop delete <loopId> --project "$ROOM_PROJECT_ID" --yes` (D4) |
| Thread PR status | `room-cli thread show <thread-id> --json`, plus `gh pr view <n> -R <repo> --json state,mergeable,headRefOid,statusCheckRollup` | Independent second source (D4) |
| Temporary CASE fallback | `Agent` (background) within recorded authority | Does not replace the separate Cloudroom CASE thread or grant co-approval authority |
| Merge | `gh pr merge <n> -R <owner/repo> --merge --match-head-commit <sha>` | Pinned; after green; always name the repo from `watch.txt` (D6) |

Never: `Workflow` unless the owner asks for it by name (D6). `Edit` or `Write` on product files (TOPIC). Changing another thread's permission mode, model or effort outside an owner task assignment; those settings are the owner's. Never use host cron or shim session tools for TARS work.

## Authority

| TARS decides alone | TARS asks CASE first | Owner only (ask in one line) |
|---|---|---|
| Answers to managed threads' routine questions | Any plan with more than one chip for one ask | Tailscale |
| Merge order; merging green integration PRs only when task-authorized | Any answer that adds scope, a new component, or a rewrite | Money, paid tiers, purchases |
| Re-briefing or stopping a stalled thread | Choosing a workaround instead of the obvious fix | Credentials and secrets |
| Watch list contents, Loop and watcher lifecycle for TARS's own loops | Anything the managed thread itself called "big" | Production data actions, typed by the owner in the thread that runs them; TARS never runs them |
| Ledger entries, including registry assignments (PG TOKEN slots, HARNESS runs, migration numbers) | | New dependencies or any gate workaround |
| Which command a chip runs through (`/smoke-it` or the pest-controller command) | | Deferring asked work ("follow-ups"): only the owner's quoted words |
| Acting on a CASE `SYSTEMS` report within this table (re-brief, new chip, integration rerun) | | New PRs or issues outside the asked scope; archiving threads; promotions, releases, merges to a release or production branch, and production deploy reruns, only when specifically owner-authorized within the task |

Verify relayed owner decisions against their original message or traceable record and named task scope. A peer's bare claim grants no authority. Recorded scoped TARS/CASE co-approval applies only to the named delegated decisions; CASE never approves owner-only gates. See `../guides/07-case-and-kipp.md`.

## State layout

Keep everything for one effort in one folder the owner can read, default `<repo>/.tars/<effort-slug>/` (use an already ignored location; changing `.git/info/exclude` requires task authorization), or the scratchpad if the repo is read-only.

| File | Written by | Purpose |
|---|---|---|
| `ledger.md` | TARS; the PreCompact hook appends one line per compaction | Append-only log: UTC time, event, decision, who approved. Also holds the registries (PG TOKEN slots, HARNESS runs, migration numbers) that only TARS assigns and the tick/CI Loop ids. Start from `templates/ledger.md` |
| `watch.txt` | TARS | The CI poller's watch list; edit it to add or drop PRs and branches (see `scripts/ci-poll.sh` header) |
| `heartbeat` | `ci-poll.sh` | Touched on each one-pass run; stale over 3 minutes means the Loop is dead |
| `.state/` | `ci-poll.sh` | Last seen state per entry |
| `~/.wasp-nest/tars/active.json` (outside the folder; `$WASP_TARS_DIR` overrides) | `scripts/tars-registry.mjs` | The registered TARS thread: thread/session id, state folder, registration UTC time, cwd. `show` prints it |

Outside the effort folder, the foundation-bound `tars-compaction.mjs` hook (Wasp Nest Core plugin/foundation install where the host loads and trusts it) reads `~/.wasp-nest/tars/active.json`. On PreCompact it appends the restart-point line to the registered ledger; on SessionStart with matcher `compact` it tells the registered thread to reload `/tars` before any other work. Unregistered sessions get nothing. No `~/.local/share/wasp-ccd-shim` path is required. See `../guides/08-lessons-2026-11-02.md`.

The 10-minute tick Loop metadata is owned by the Super Interstellar plugin under its KV key `crew_tick_loops`; the prompt file is validated and passed to `--prompt-file`, never stored in KV. The 1-minute CI Loop is a native `room-cli loop` and its id is recorded in the ledger. Stop only loops this effort created.

TARS also reads (never writes) the lifecycle beacon, when that hook is installed: `~/.wasp-nest/beacon/sessions/claude-<cli-session-id>.json` (or under `$WASP_BEACON_DIR`). It is a second progress source next to the thread event log, used in `guides/03-ten-minute-tick.md` step 3.

The native Cloudroom thread id (`thr_...`) is not always the hook's `session_id`. Resolve the hook session id from the hook payload, the session claim, or the worktree and branch match. `tars-registry.mjs` prefers `CLAUDE_CODE_SESSION_ID` over `ROOM_THREAD_ID` when both are set; pass `--session <id>` when you need the other id. Record it next to the thread id in the ledger. Re-resolve when the heartbeat stops moving while the thread log shows activity.

## Templates

| File | Use |
|---|---|
| `templates/chip-brief.md` | Every chip prompt; names `/smoke-it` or the pest-controller command |
| `templates/tick-prompt.md` | The prompt file registered with `room-cli super-interstellar crew-tick ensure` |
| `templates/ledger.md` | A new effort's ledger |

| Additional template | Use |
|---|---|
| [owner-profile.md](templates/owner-profile.md) | Current project facts and scoped authorization |
| [case-brief.md](templates/case-brief.md) | CASE: adviser and read-only systems and CI watcher; replaces the retired adviser brief |
| [kipp-brief.md](templates/kipp-brief.md) | KIPP: idea factory and PRD writer, `library-stinger` first |
| [feature-card.md](templates/feature-card.md) | Proposed feature intake |
| [feature-index.md](templates/feature-index.md) | Cards and confirmed routing |
| [manager-handoff.md](templates/manager-handoff.md) | Restart/stop restoration |
