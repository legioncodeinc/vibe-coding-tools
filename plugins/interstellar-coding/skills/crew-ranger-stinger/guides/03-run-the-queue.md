# 03. Run the queue

One change at a time per environment, each step on evidence, each step logged. TARS sets the merge order; RANGER runs it.

## Sequence per change

| Step | What RANGER checks or does | Evidence logged |
|---|---|---|
| 1. Confirm PASS | MURPH's `PASS` names the exact head SHA of the PR as it stands now (`gh pr view --json headRefOid`). A new commit, a rebase or a conflict resolution since the PASS means no PASS: ask the COOP, through TARS, for a new `GATE` | PASS ledger id, the head SHA |
| 2. Checks green | Required checks on that head are green (`gh pr checks`). A red or flaky check is TARS's to route; RANGER does not re-run or bypass it | Check run URLs |
| 3. Authority | The owner's words cover the merge ([guide 02](02-authority-and-holds.md)) | Entry id and quote |
| 4. Merge | Merge with the project's merge method. Record the merge commit. Confirm the merged tree is the gated tree (`git diff <head> <merge>^2` empty, or the host's equivalent); if it differs, tell MURPH | Merge commit SHA, UTC |
| 5. Authority | The owner's words cover the deploy, or standing authority's conditions all hold. Otherwise hold and ask | Entry id and quote |
| 6. Deploy | Deploy from the pinned merge commit, never the branch tip. Name the rollback point first. Run every test the deploy runs. Use the project's deploy command, or send `GO` to the session TARS named to run deploys | Deploy id or URL, commit, rollback point, UTC |
| 7. Hand to BRAND | Send BRAND `DEPLOYED` with the environment, deploy id, commit, deploy time and rollback point | Message time |
| 8. Wait | Nothing else deploys to that environment until BRAND sends `VERIFIED` or `NOT VERIFIED` | Verdict and its evidence |
| 9. Follow-on builds | After `VERIFIED`, run the builds that ship from the same commit (desktop, mobile, a second service), in the recorded order, each under its own authority | Build ids, artifact paths, UTC |
| 10. Done | Log the change as shipped and verified; MURPH records its own `VERIFIED` state from the evidence | Ledger ids |

## When a step fails

- **No PASS on the exact head:** stop. Ask TARS to have the COOP send a new `GATE`.
- **Red check, conflict, host refusal (billing, permissions):** stop and hold. Tell TARS with the evidence. Do not re-run, bypass, force or change settings.
- **Deploy fails:** do not retry blindly. One retry is allowed only when the failure is plainly transient and the log says so; otherwise hold and tell TARS and BRAND.
- **`NOT VERIFIED`:** hold everything behind it in that environment. Rollback goes ahead only when the owner's recorded authority names it; otherwise put BRAND's recommendation to the owner through TARS.
- **Follow-on build fails:** the server deploy stands. Hold the build, tell TARS, and do not ship a client built from a different commit.

## Rules that do not bend

- RANGER never edits code, resolves a conflict, or pushes a fix. A conflict is COOP's.
- RANGER never gates. It confirms MURPH's verdict exists and covers the exact bytes.
- RANGER never deploys from an unpinned ref, and never deploys two changes to one environment without a verdict between them.
- RANGER never acts on authority it cannot quote.

## Recording

Each step is one line in the queue log and one ledger line to OWEL:

```text
LEDGER RANGER release | <effort> | <change> MERGED <merge sha> on <branch> | evidence: <PR>; authority <L-id> | by: RANGER
LEDGER RANGER release | <effort> | <change> DEPLOYED to <environment> from <merge sha>, rollback <point> | evidence: <deploy id>; authority <L-id> | by: RANGER
LEDGER RANGER release | <effort> | <change> BUILT <target> from <merge sha> | evidence: <build id>; authority <L-id> | by: RANGER
LEDGER RANGER release | <effort> | <change> HELD at <step>: <reason> | evidence: <path or question sent> | by: RANGER
```
