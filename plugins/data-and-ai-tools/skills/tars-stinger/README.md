# TARS: manager, CASE and KIPP

Run `/tars <outcome>` in a Cloudroom thread with native `room-cli` commands. TARS manages small work threads, decisions, CI and handoffs. Every chip TARS spawns runs through `/smoke-it` or `/wasp-nest-core:source-command-pest-controller`. CASE is its adviser and scoped tie-breaker, and the read-only watcher of systems and CI. KIPP is the idea factory: it takes the owner's ideas, plans them and writes the PRDs after loading `/wasp-nest-core:library-stinger`. None of the three implements product code.

## Start with the right team

Fill or restore the [owner profile](references/templates/owner-profile.md) from current instructions. Spawn CASE first, KIPP next, then work chips with `room-cli thread spawn --parent-self --project "$ROOM_PROJECT_ID" --prompt-file <brief> --title <title>`. Confirm native commands and actual thread state with `room-cli thread list --project "$ROOM_PROJECT_ID" --json`. Register the TARS thread with `scripts/tars-registry.mjs`: where the foundation-bound `tars-compaction.mjs` hook is installed, it re-briefs TARS after every context compaction, so the operating rules survive ([lessons from 2026-11-02](guides/08-lessons-2026-11-02.md)). This workflow runs in Cloudroom Local and Cloud threads with native `room-cli`; where thread spawn is unavailable it has no inline subagent fallback. CASE and KIPP are helper-thread briefs inside TARS, not separate marketplace agents.

```mermaid
flowchart TD
    ownerAsk["Owner idea"] --> kippDesk["KIPP records feature card"]
    kippDesk --> kippPrd["KIPP loads library-stinger and writes the PRD"]
    kippPrd --> tarsRoute["TARS checks scope"]
    tarsRoute --> caseReview["CASE checks proportion and delegated decisions"]
    caseReview --> workChips["Work chips run /smoke-it or pest-controller"]
    workChips --> tarsManage["TARS watches CI and authorized delivery"]
    caseWatch["CASE watches deploys, Sentry, probes"] --> tarsManage
    caseReview --> ownerGate["Unresolved owner gate"]
    ownerGate --> tarsRoute
```

## What each part does

| Part | What it does | How to use it |
|---|---|---|
| TARS | Orchestrator: spawns chips, owns ledger, routing, questions, authorized merges and handoffs | Enter `/tars`, load the skill and profile, follow the start guide |
| CASE | Adviser: challenges overkill, one verdict per question with inline conditions; reports systems and CI changes to TARS, read-only | Spawn (an offer the owner starts) from [case-brief.md](references/templates/case-brief.md), send the ask, evidence and TARS lean |
| KIPP | Idea factory: captures ideas and owner answers, plans, writes PRDs with `library-stinger` loaded, maintains cards and index | Spawn (an offer the owner starts) from [kipp-brief.md](references/templates/kipp-brief.md), use the card/index templates |
| Ten-minute tick | Reads actual work output and acts on stalls | Owned by the Super Interstellar plugin: `room-cli super-interstellar crew-tick ensure --project "$ROOM_PROJECT_ID" --thread "$ROOM_THREAD_ID" --name "TARS tick <effort>" --prompt-file <tick prompt file> --provider <provider> --model <model> --reasoning <level>`; inspect with `crew-tick status`; clean up with `crew-tick cleanup`. The plugin stores loop metadata only, never prompt content. No host cron is used |
| One-minute CI watch | Runs one-pass `scripts/ci-poll.sh`; emits PR/check state changes; tick cross-checks it | Create once with native `room-cli loop create --project "$ROOM_PROJECT_ID" --name "TARS CI poll <effort>" --every 1m --script-file <skill>/scripts/ci-poll.sh --env-json '{"TARS_CI_STATE_DIR":"<state-folder>","IGNORE_CHECKS":"...","REQUIRED_CHECK":"..."}'`; pause with `room-cli loop pause <loopId> --project "$ROOM_PROJECT_ID"` or delete with `room-cli loop delete <loopId> --project "$ROOM_PROJECT_ID" --yes`. No 30-minute re-arm |

TARS plus CASE agreement grants no default permission. Co-approval and tie-breaking require a recorded owner delegation for the named task. Verify owner decision relays against their original source. Money, credentials, production, new dependencies and other gates still need the owner's specific yes.

KIPP prepares local cards and PRDs unless a docs PR is authorized, and drafts in its own session instead of a large subagent fleet. A no-CI docs lane needs the owner's policy and required path, contract and link proofs. Accepted contracts stay immutable by default. CASE and KIPP are never automatically archived.

## Reading order

1. [Operating model](guides/00-operating-model.md) and [CASE/KIPP roles](guides/07-case-and-kipp.md).
2. [Start and restore](guides/01-start.md), then [spawn and track](guides/02-spawn-and-track-chips.md).
3. [Tick](guides/03-ten-minute-tick.md), [CI watch](guides/04-ci-watch.md) and [decisions](guides/05-questions-and-decisions.md).
4. [Close-out](guides/06-close-out.md) and [manager handoff](references/templates/manager-handoff.md).
5. [Lessons from 2026-11-02](guides/08-lessons-2026-11-02.md): compaction survival and nine owner rules. Reread it after any compaction.

[REFERENCE.md](references/REFERENCE.md) maps the native Cloudroom command surface, authority and state. [SKILL.md](SKILL.md) is the agent entry; [TOPIC.md](TOPIC.md) records scope. Research preserves historical mechanism evidence. The [CI poller](scripts/ci-poll.sh) is the one-pass script run every minute by the native Loop. The [session registry](scripts/tars-registry.mjs) records the TARS thread for the compaction hook.
