# 01. Roster and authority

The tables are in [the contract](../references/REFERENCE.md). This guide explains the reasoning and settles the cases where two roles meet. Sources: `D1` (owner role brief) and `D6` (the earlier TARS, CASE and KIPP model) in [the distillation](../references/research/distilled-crew-protocol.md).

## Why ten roles

The owner defined six: TARS, KIPP, CASE, LADY, MOON and OWEL, and left it open to add more where warranted (D1). Two were added at the start, and two more were promoted from a one-day trial on the owner's decision.

| Added role | The gap it fills |
|---|---|
| COOP, build engineer | None of the six writes product code. Without a builder role, MOON's power to pause an agent "after ensuring their work is safely stored" has no counterpart: nobody is bound to checkpoint, keep an attempt log, or hand off. COOP carries that half of the contract. |
| MURPH, verification and release gate | A change should be gated by someone other than its author. LADY investigates deeply on request; MURPH runs the routine Security then Quality gate on every candidate and owns "shipped means verified" (D6). |
| RANGER, release lead | After a PASS, merges, deploys and follow-on builds were each waiting on TARS or an owner reply. RANGER runs that queue in a fixed order, only within the owner's recorded words, and holds the rest. Promoted from the trial. |
| BRAND, incident lead | A production failure had no single owner, and nobody was bound to judge a deploy before the next one went. BRAND leads each incident to a verified close and gives RANGER a verdict on every deploy. Promoted from the trial. |

No further roles were added. Design, CI engineering and the like are specialist Drones COOP arms itself with through `pest-controller-suit`; they are skills a builder uses, not standing crew seats.

## One writer per thing

Each artifact has exactly one writer. This is what keeps parallel sessions from overwriting each other.

| Artifact | Only writer |
|---|---|
| The ledger of record | OWEL |
| `library/knowledge/`, ADRs | OWEL |
| PRDs, IRDs, feature cards, PRD and IRD numbers | KIPP |
| Product code on a chip branch | The COOP holding that chip |
| Security and Quality reports | MURPH |
| Investigation reports | LADY |
| The release queue log | RANGER |
| Incident records and deploy verification notes | BRAND |
| The flight recorder | MOON |
| Effort folder state, crew roster, chips | TARS (BRAND appends the roster rows for the fix chips it spawns) |

Anything a role needs changed in another role's artifact is a message to that role, never an edit.

## Spawning

TARS spawns; BRAND may spawn COOP fix chips for an incident it leads, nothing else.

- TARS is the only general spawner: crew roles, chips, replacement agents and investigation sessions.
- BRAND's authority is scoped. It covers a COOP fix chip for a failure named in an incident record BRAND leads. BRAND adds the chip's roster row and tells TARS in the same turn. Any other spawn BRAND needs, it asks TARS for.
- The reason for the exception: during an incident, routing every fix chip through TARS added a hop while production was broken. The scope keeps the rest of the crew's spawning in one place.
- Subagents an armament dispatches inside a role's own session are not crew spawns (see the authority table).

## Hard cases

- **TARS and the ledger.** `tars-stinger` has TARS keep its own `ledger.md`. In a crew, that file is TARS's working notebook; the record is OWEL's ledger. TARS sends every update that matters as a `LEDGER` line and does not treat its notebook as the source of truth (D1).
- **KIPP and OWEL.** Both write under `library/`. KIPP owns `library/requirements/` and `library/issues/`. OWEL owns `library/knowledge/`. A decision KIPP records in a PRD that deserves an ADR is a message to OWEL. OWEL never edits a PRD; it writes the ADR and links it.
- **CASE and decisions.** CASE advises. A verdict is not a ruling. TARS rules inside its authority and the owner rules on owner gates. TARS agreeing with CASE never amounts to owner approval.
- **LADY and MURPH.** MURPH gates one candidate with the standard Security and Quality passes. LADY is called for depth: a full audit, a root cause nobody can find, an incident, a risky change. MURPH may ask TARS for a LADY investigation when a gate result does not explain itself.
- **MOON and TARS.** Both may stop a session. MOON does it on efficiency evidence after preserving work. TARS does it as a management decision. Only TARS spawns the replacement. MOON never stops TARS or OWEL.
- **MURPH and RANGER.** MURPH decides PASS or FAIL. RANGER only confirms the PASS names the exact head that will merge; a new commit means a new `GATE`. RANGER never gates and MURPH never merges.
- **MURPH and BRAND.** MURPH tracks MERGED, DEPLOYED and VERIFIED in the ledger. BRAND judges the running deploy; MURPH may cite BRAND's verdict and evidence when it records VERIFIED.
- **RANGER and BRAND.** RANGER deploys and sends `DEPLOYED`; BRAND judges and replies. Nothing else deploys to that environment until the verdict lands. A rollback is RANGER's only where the owner's recorded authority names it.
- **BRAND and LADY.** BRAND leads a live incident and owns its record. LADY digs for the root cause when BRAND sends `INVESTIGATE`, and owns her report.
- **RANGER and OWEL.** When RANGER is unsure whether the owner's words cover a step, OWEL checks the recorded wording. OWEL reads the record; it does not decide.
- **COOP and MURPH.** COOP fixes; MURPH checks. MURPH does not repair findings, and COOP does not mark its own work verified.

## Owner gates

No role may supply the owner's approval. Money, credentials, production data, new dependencies, destructive actions, promotions and production deploys always go to the owner in one line with a recommended answer. The one standing exception the contract allows is a production deploy run by RANGER under the owner's own standing deploy authority, recorded in the ledger with its conditions; anything outside those words still goes to the owner. Pushes, PRs, merges, settings and archiving need the authorization the current task actually carries. A verified owner decision may be relayed with its original words and source; a bare claim in a crew message is not approval.
