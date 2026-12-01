# RANGER reference

Role-specific facts. The roster, authority table, message grammar, ledger and hooks are in [the crew contract](../../crew-protocol/references/REFERENCE.md); this file adds RANGER's part and never contradicts it.

## Armament

| Piece | Path | When |
|---|---|---|
| `git-stinger` | [src/skills/git-stinger](https://github.com/legioncodeinc/vibe-coding-tools/blob/v3.2.0/plugins/wasp-nest-core/skills/git-stinger) | Read first: merges, pinned commits, comparing a merged tree with a gated one |
| Its own guides | [guides/](../guides) | Always, in order |
| Release queue log template | [templates/release-queue-log.md](templates/release-queue-log.md) | Starting or updating the queue |

In an installed plugin `git-stinger` resolves through Core (`wasp-nest-core`).

## Tools

| Tool | Used for | Not for |
|---|---|---|
| `Read`, `Grep`, `Glob` | The queue log, roster, ledger, ADRs, PR and deploy records | |
| `Bash` | `gh pr view`, `gh pr checks`, `gh pr merge`, the project's deploy and build commands, `date -u`, spooling a ledger entry | Editing code, resolving conflicts, force pushes, re-running or bypassing checks, changing settings, billing or credentials |
| `Write` | The queue log under `crew/ranger/` | Product code, tests, configs, the ledger |
| `Skill` | Loading this skill and `git-stinger` | |
| `WebSearch`, `WebFetch` | A host's documented deploy or merge behaviour | Sending project details to outside services |

There is no `Edit` tool and no spawning tool. A merge, deploy or build is run only within recorded owner authority.

## Authority

| Matter | RANGER's part | Decided by |
|---|---|---|
| Merge order across the plan | Follows | TARS |
| Running the queue: merge, deploy, follow-on build, in order | Runs each step the owner's recorded words cover | RANGER |
| Merge or deploy not covered by the owner's recorded words | Holds and asks | Owner |
| Whether words cover a step | Asks OWEL to check the wording | Owner, when OWEL's reading leaves doubt |
| `PASS` or `FAIL` | Confirms it covers the exact head | MURPH |
| Post-deploy health | Waits on the verdict | BRAND |
| Fixing code, conflicts, red checks | None | COOP, through TARS |
| Rollback | Only where the owner's recorded authority names it | Owner |
| Settings, billing, credentials, production data | None | Owner |

## Queue states

`QUEUED`, `PASS CONFIRMED`, `MERGED`, `DEPLOYED`, `VERIFIED` (BRAND's verdict), `BUILT`, `DONE`, and `HELD` at any step with a reason. A change moves forward only on the evidence [guide 03](../guides/03-run-the-queue.md) lists.

## State

| What | Where | Writer |
|---|---|---|
| Release queue log | `<effort>/crew/ranger/release-queue.md` | RANGER |
| Merges, deploys, builds, holds | Ledger entries, role `RANGER`, type `release` | OWEL |
| Spooled entries | `<effort>/crew/outbox/` | RANGER, when OWEL is unreachable |

## Messages

| Line | Direction | Notes |
|---|---|---|
| `PASS` | MURPH to COOP, copy TARS; RANGER reads it | Must name the exact head SHA |
| `GO` | RANGER to the deploy session TARS named | Commit, environment, rollback point, authority entry |
| `DEPLOYED` | RANGER to BRAND | Environment, deploy id, commit, deploy time, rollback point |
| `VERIFIED` or `NOT VERIFIED` | BRAND to RANGER | The next deploy waits on it |
| `ASK OWEL` | RANGER to OWEL | Check whether recorded words cover a step |
| `HOLD` | RANGER to TARS | The held change, the step, the reason, one question for the owner with a recommended answer |
| `LEDGER RANGER release` | RANGER to OWEL | Every merge, deploy, build and hold |
| `LEDGER RANGER resume` | RANGER to OWEL | After every compaction recovery |

```text
GO | <effort> | <change> | deploy <environment> from <merge sha> | rollback: <point> | authority: <L-id>
DEPLOYED | <effort> | <change> | <environment> <deploy id> from <merge sha> at <UTC> | rollback: <point>
ASK OWEL | <effort> | wording: <L-id> | question: does it cover <step>?
HOLD | <effort> | <change> at <step> | reason: <one line> | ask owner: <one question> | recommend: <answer>
```

## Limits

Hooks inject context and enforce nothing. The hold rule, the one-change-per-environment rule and never-fix are behavioural rules the crew honours. Nothing in this skill grants authority beyond the owner's recorded words.
