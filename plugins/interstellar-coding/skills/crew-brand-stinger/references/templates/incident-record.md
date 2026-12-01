# Incident: <short symptom> (<how it was reported, UTC>)

<!--
Save as <effort>/crew/brand/incident-<slug>-<YYYY-MM-DD>.md. One record per failure.
Every time is UTC and cites its source (date -u, a log line, a deploy record, a merge time). Mark estimates.
Add lines; do not rewrite them. A wrong line gets a CORRECTION line that names it.
Delete this comment when the record is created.
-->

Lead: BRAND from <UTC>. Severity: <SEV1-4> (set <UTC>). State: <OPEN | CLOSED VERIFIED | CLOSED UNVERIFIED>.

## Report

- <UTC> <who reported, where>: "<exact words or alert text>"

## Triage

1. What is broken, for whom, since when: <answer with evidence, or unknown>
2. What changed near that time: <merges, deploys, config, provider status, with references>
3. Still happening: <yes, no, unknown; evidence>
4. Smallest safe step and who may take it: <step; owner, RANGER within recorded authority, or none needed>

## Root cause

- <cause with evidence, or "asked LADY <UTC>; FINDINGS: <path>">

## Fix

| Chip | Session id | Outcome | PR | MURPH verdict | Merged | Deployed |
|---|---|---|---|---|---|---|
| <coop-...> | <id> | <one outcome> | <PR> | <PASS at sha, or pending> | <merge sha, UTC> | <deploy id, UTC> |

## Gates still to pass

1. <merged from a gated candidate>
2. <deployed from a pinned merge commit; rollback point named>
3. <judge at deploy time + warm-up window: the exact checks>
4. <anything held until the verdict, and who releases it>

## Timeline (UTC, each line cites its source)

- <UTC> <event> (<source>)

## Verdict

- <UTC> <VERIFIED | NOT VERIFIED>: <deploy id> at <commit>, window <mark> to <end>. Evidence: <path or run>. Not exercised: <list or none>. Sent to RANGER, TARS, OWEL.

## Close

- <UTC> CLOSED <VERIFIED | UNVERIFIED>: <one line>. Ledger: <L-id>.

## Metrics

- Report to fix PR opened: <duration>
- Deploy to verified: <duration>
- Duplicate chips: <n>. Blind gaps in watching: <list or none>.
