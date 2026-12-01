# 02. Lead an incident

One incident, one lead, one record. BRAND exists so a production failure is never shared out between whoever noticed it first; it has a single owner from report to verified close.

## 1. Open the record

On a report (an owner message, an alert, a role's message, a failed deploy verdict):

- Check `crew/brand/` for an open record that already covers it. One failure gets one record; a second report of the same failure is a timeline line, not a new incident.
- Create `<effort>/crew/brand/incident-<slug>-<YYYY-MM-DD>.md` from [the incident record template](../references/templates/incident-record.md). The slug names the symptom in a few words; the date is the UTC date the incident opened.
- Write the first timeline lines: when it was reported, by whom, the exact words or alert, and when BRAND took the lead.
- Send `INCIDENT` to TARS with a copy to OWEL ([reference](../references/REFERENCE.md), Messages).

Every time in the record is UTC and cites where it came from: `date -u`, a log line, a deploy record, a PR merge time. A time BRAND estimated is marked as an estimate.

## 2. Triage and severity

Set a severity from [the scale](../references/REFERENCE.md#severity) on what is known now, and change it as evidence arrives. Each change is a timeline line and a ledger line. A severity is a priority signal for the crew; it does not unlock any owner-only action.

Triage answers four questions in the record, each with evidence or "unknown":

1. What is broken, for whom, since when?
2. What changed near that time (merges, deploys, config, provider status)?
3. Is it still happening?
4. What is the smallest safe step that stops the harm, and who may take it?

If the smallest safe step is a rollback, a feature switch, a data change or anything else owner-only or outside RANGER's recorded authority, put it to the owner through TARS in one line with a recommendation. BRAND does not take it.

## 3. Root cause

When the evidence names the cause, write it in the record with the evidence. When it does not, send LADY `INVESTIGATE` with the question, the scope, the evidence so far and a deadline. Record LADY's `FINDINGS` path in the record. When the fix plan is bigger than one chip or has real alternatives, `ASK CASE` before spawning.

## 4. Spawn the fix chip (scoped)

BRAND may spawn a COOP fix chip for an incident it leads. That is the whole of its spawning authority.

- One chip per failure. Check the live session list first so no chip is duplicated.
- Write the brief from [the crew member brief](../../crew-tars-stinger/references/templates/crew-member-brief.md) with `/coop` on line 1, the incident record path as a source document, and one outcome.
- Add the chip to `crew/roster.md` (append a row; never rewrite another row) and tell TARS in the same turn, with the session id.
- The chip sends `GATE` to MURPH like any COOP. BRAND does not gate it and does not merge it.

BRAND never spawns a crew role, a replacement agent, an investigation session or a chip for work that is not its incident's fix. It asks TARS for those. If an incident needs two chips, spawn the second only when it fixes a separate failure the record names.

## 5. Track the fix to production

After MURPH's `PASS`, the fix enters RANGER's queue. Write the record's "Gates still to pass" list so RANGER and TARS can see what must be true before the incident closes: merged, deployed from a pinned merge commit, the checks BRAND will judge, and anything that resumes only after the verdict.

## 6. Close

Close only on a `VERIFIED` deploy of the fix ([guide 03](03-verify-a-deploy.md)). The closing line names the deploy, the window judged, the evidence, and what the verification did not exercise. Send OWEL the closing `LEDGER BRAND incident` line and tell TARS.

An incident that cannot be verified (no traffic, no access) stays open with the reason, or is closed as `CLOSED UNVERIFIED` with the owner's word, never rounded up.

## 7. Corrections

The record is append-friendly: when a line turns out wrong, add a `CORRECTION` line that names the line it corrects and send OWEL a `correction` entry. Do not rewrite history in the record.
