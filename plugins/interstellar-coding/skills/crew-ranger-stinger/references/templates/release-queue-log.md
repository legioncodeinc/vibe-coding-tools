# Release queue: <effort name>

<!--
Save as <effort>/crew/ranger/release-queue.md. Kept by RANGER.
Add lines; do not rewrite them. A wrong line gets a CORRECTION line that names it.
Every time is UTC and cites its source. Delete this comment when the log is created.
-->

Owner: <name>. Integration branch: <branch>. Started: <UTC>.

## Authority on record

| Ledger id | Owner's words (verbatim) | Question they answered | Covers | Excludes |
|---|---|---|---|---|
| <L-id> | "<words>" | "<question>" | <merges, environments, builds> | <what still needs a new yes> |

## Queue

| # | Change (PR) | Head SHA | MURPH PASS | Merge commit | Environment | Deploy id | Rollback point | BRAND verdict | Follow-on builds | State |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | <PR> | <sha> | <L-id at sha> | <sha, UTC> | <env> | <id, UTC> | <point> | <VERIFIED at UTC, or pending> | <target: build id> | <QUEUED, PASS CONFIRMED, MERGED, DEPLOYED, VERIFIED, BUILT, DONE, HELD> |

## Holds

| UTC | Change | Step | Reason | Question asked | Released (UTC, L-id) |
|---|---|---|---|---|---|

## Log (UTC, each line cites its source)

- <UTC> <change> <step>: <what happened> (<source>; authority <L-id>)
