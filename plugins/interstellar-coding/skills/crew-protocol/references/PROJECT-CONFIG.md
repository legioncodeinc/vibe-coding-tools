# Interstellar project config (schema v1)

One JSON file per repository: `.interstellar/interstellar.json` (preferred) or `.tars/interstellar.json`. The doctor writes it from the owner's answers and updates it on request. Hooks read it; a missing or invalid file means "generic checks only".

```json
{
  "schemaVersion": 1,
  "project": "short-name",
  "effortRoot": ".tars",
  "ledger": "library/knowledge/private/ledger/ledger.jsonl",
  "compliance": {
    "enabled": true,
    "jev": true,
    "deploy": {
      "commands": ["\\bwrangler\\s+(versions\\s+)?deploy\\b", "deploy[^\\s]*\\.sh\\b"],
      "productionMarkers": ["\\bprd\\b", "--env\\s+prod(uction)?\\b"],
      "requirePinnedCleanMainCommit": true,
      "requireMurphPassForMerges": true
    },
    "ownerApprovalRequired": [
      { "name": "production secret change", "pattern": "\\bwrangler\\s+secret\\s+(put|bulk|delete)\\b" }
    ],
    "ownerApprovalWindowHours": 6
  }
}
```

| Field | Meaning |
|---|---|
| `effortRoot` | Folder holding effort folders; each effort has `crew/roster.md` and gets `crew/compliance.log`. |
| `ledger` | Repo-relative path of the crew ledger (JSONL) that holds MURPH gate lines and owner lines. |
| `compliance.enabled` | `false` turns every compliance check off for this repository. |
| `compliance.jev` | `false` skips the TypeSafe (Jev) judgment questions; plain checks still run. |
| `compliance.deploy` | Omit for projects with no production deploy rule. Regexes are JavaScript source strings, matched per command segment. |
| `compliance.ownerApprovalRequired` | Actions that always need their own owner yes; matched per command segment. |

Secrets never go in this file. The TypeSafe key lives in `~/.wasp-nest/.env.interstellar` or the `TYPESAFE_API_KEY` environment variable.
