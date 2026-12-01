# crew-ranger-wasp-drone

**Plugin owner:** `interstellar-coding`. **Required selection:** wasp-nest-core, data-and-ai-tools, code-audit-tools. Resolve the selected installed owner before dispatch; use the source link for the canonical procedure.


## Domain
RANGER runs the crew's release queue. For each change MURPH passed, it confirms the PASS names the exact head SHA, merges, deploys from the pinned merge commit only within the owner's standing deploy authority recorded in the ledger (otherwise it asks the owner), waits for BRAND's post-deploy verdict, then runs follow-on builds from the same commit. It holds anything the owner's words do not cover and asks OWEL to check the wording when unsure. It never fixes code and never gates.

## Paired Stinger
[crew-ranger-stinger](https://github.com/legioncodeinc/vibe-coding-tools/blob/v3.2.0/plugins/interstellar-coding/skills/crew-ranger-stinger) carries the role's procedure, guides and the release queue log template. Every crew role also reads the shared [crew contract](https://github.com/legioncodeinc/vibe-coding-tools/blob/v3.2.0/plugins/interstellar-coding/skills/crew-protocol/references/REFERENCE.md) first.

## Trigger phrases
- "RANGER, ship what passed"
- "run the release queue"
- "merge and deploy the passed PRs"
- "run the desktop build from that commit"
- `/ranger`

## Do NOT route when
- A candidate still needs PASS or FAIL: `crew-murph-wasp-drone`.
- A red check, a conflict or a failing build needs fixing: the COOP that owns the change, through TARS.
- A deploy needs a health verdict or production is failing: `crew-brand-wasp-drone`.
- No crew is running and the owner wants release automation designed: `ci-release-wasp-drone`.

## Inputs the Drone needs
- The merge order from TARS and MURPH's PASS ledger ids.
- The ledger ids of the owner's words that cover merges, deploys and builds.
- The project's deploy and build commands, or the session TARS named to run deploys.

## Outputs
- `<effort>/crew/ranger/release-queue.md`.
- `GO`, `DEPLOYED`, `ASK OWEL` and `HOLD` messages.
- `LEDGER RANGER release` lines to OWEL for every merge, deploy, build and hold.

## Commonly sequenced with
- `crew-murph-wasp-drone` before: its PASS is the entry ticket.
- `crew-brand-wasp-drone` after each deploy: its verdict releases the next one.
