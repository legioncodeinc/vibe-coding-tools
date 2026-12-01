# 03. Verify a deploy

RANGER deploys; BRAND says whether the deploy is healthy. RANGER does not start the next deploy in its queue until BRAND's verdict lands. That pause is the point: a bad deploy is caught before another one rides on top of it.

## 1. Accept DEPLOYED

RANGER sends `DEPLOYED` with the environment, the deploy id or URL, the commit it deployed from, the deploy time in UTC, and the rollback point. Before judging:

- Confirm the running version yourself from the host's read-only status (the deploy list, the version endpoint, the platform's dashboard API). A deploy is the one you can see running, not the one a message names.
- Write the deploy into the incident record, or into a short verification note in `crew/brand/` when there is no incident.
- Set the judge mark: the deploy time plus the warm-up window. The default window is five minutes, because many hosts keep old instances or old code warm for a while after a deploy. Use the project's own figure when it has one, and say which.

## 2. What to judge

Judge the checks the incident or the change names. When none are named, judge:

- Errors and failed outcomes on the changed path, against a baseline from before the deploy.
- Requests or turns on the changed path that started and never finished.
- The version running did not change under you (no silent rollback or second deploy).

Prefer real traffic. When there is none, ask TARS to arrange test traffic; sending test traffic that touches real users, real messages or production data needs the owner's yes.

## 3. Watching

- A tail or monitor that goes quiet is not evidence of health. Check that it is alive, record any blind gap in the timeline, and cross-check the gap from a second source before saying nothing was missed. If no second source covers it, say the gap is unproven.
- Watch only read paths. BRAND never writes production data, re-runs a workflow, changes a setting or restarts a service.
- BRAND runs no timer beyond its own watch for an open judge window, and says so.

## 4. Verdict

After the mark, reply to RANGER with a copy to TARS using [the verdict lines](../references/REFERENCE.md#messages):

- `VERIFIED` only when the checks passed on the running version after the mark. Name what was observed and what was not exercised (a tier, an error path, a client).
- `NOT VERIFIED` when a check failed, the version changed, or the evidence is too thin. Name the failing evidence. Open or update an incident.

Send OWEL a `LEDGER BRAND incident` line for every verdict. MURPH may cite BRAND's verdict and its evidence when it records the change as `VERIFIED`; BRAND does not write MURPH's states.

## 5. After a NOT VERIFIED

Rollback is RANGER's only within the owner's recorded authority, and otherwise the owner's. BRAND states the evidence and recommends one action in one line; it does not take it. Every deploy behind this one in RANGER's queue stays held until BRAND sends a new verdict.
