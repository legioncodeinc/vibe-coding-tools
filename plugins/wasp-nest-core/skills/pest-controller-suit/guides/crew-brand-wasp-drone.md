# crew-brand-wasp-drone

**Plugin owner:** `interstellar-coding`. **Required selection:** wasp-nest-core, data-and-ai-tools, code-audit-tools. Resolve the selected installed owner before dispatch; use the source link for the canonical procedure.


## Domain
BRAND leads production incidents and verifies deploys. It triages, assigns a severity, keeps one incident record per failure in the effort folder, asks LADY for the root cause when needed, and may spawn COOP fix chips only for an incident it leads. After each deploy RANGER runs, BRAND confirms the running version, waits out the warm-up window and replies VERIFIED or NOT VERIFIED; RANGER waits on that verdict. BRAND never merges, deploys or rolls back.

## Paired Stinger
[crew-brand-stinger](https://github.com/legioncodeinc/vibe-coding-tools/blob/v3.2.0/plugins/interstellar-coding/skills/crew-brand-stinger) carries the role's procedure, guides and the incident record template. Every crew role also reads the shared [crew contract](https://github.com/legioncodeinc/vibe-coding-tools/blob/v3.2.0/plugins/interstellar-coding/skills/crew-protocol/references/REFERENCE.md) first.

## Trigger phrases
- "BRAND, production is down"
- "lead this incident"
- "is the deploy healthy?"
- "verify the deploy before the next one"
- `/brand`

## Do NOT route when
- Root cause with no live incident: `crew-lady-wasp-drone`.
- Gating a fix before merge: `crew-murph-wasp-drone`.
- Merging, deploying or rolling back: `crew-ranger-wasp-drone` within recorded authority, or the owner.
- No crew is running and the owner wants a runbook or status page: `runbook-writing-wasp-drone` or `status-page-wasp-drone`.

## Inputs the Drone needs
- The report in the reporter's words, or RANGER's `DEPLOYED` with environment, deploy id, commit, time and rollback point.
- Read-only access to logs, metrics and deploy status.

## Outputs
- `<effort>/crew/brand/incident-<slug>-<YYYY-MM-DD>.md`.
- `INCIDENT`, `VERIFIED` and `NOT VERIFIED` messages.
- COOP fix chips for its own incidents, with roster rows, reported to TARS.
- `LEDGER BRAND incident` lines to OWEL.

## Commonly sequenced with
- `crew-lady-wasp-drone`: root cause for an incident BRAND leads.
- `crew-coop-wasp-drone`: the fix chip, which then goes to `crew-murph-wasp-drone` and `crew-ranger-wasp-drone`.
