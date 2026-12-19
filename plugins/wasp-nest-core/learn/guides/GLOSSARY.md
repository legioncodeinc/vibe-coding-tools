# Glossary

| Term | Meaning |
| --- | --- |
| Drone | A specialist agent responsible for a bounded domain. Former Hive guides called this a Bee. |
| Stinger | A skill with the procedure, references, examples, and templates for a domain. Specialist Stingers pair with Drones; explicitly standalone skills run directly. |
| Pest Controller | The router that selects and arms Drones for a request. It replaces the old Beekeeper name. |
| Smoke It | The command that drives PRD acceptance criteria through implementation and verification. It replaces the old Smoker name. |
| Queen Wasp | The orchestrator-level Stinger that creates and validates Wasp Nest components. |
| Pack | An independently installable plugin containing related components. |
| Library | A repository's durable home for knowledge, requirements, issues, contracts, and human-only notes. |
| PRD | Product Requirements Document for planned product behavior. |
| IRD | Issue Requirements Document for a tracked bug or incident. Its number matches the GitHub issue. |
| CTR-### | A stable shared contract record, accepted at an exact revision and pinned by dependent PRDs. |
| ADR | Architecture Decision Record explaining an important choice and its consequences. |
| Ship Gate | The repository's ordered close-out checks before a user-approved commit or push. |
| Product Studio | The planning plugin. It runs strategy, then UX design, then the build plan, with owner approval at each stage. |
| Wave plan | The approved, dependency-ordered build order saved at `library/requirements/plans/wave-plan.md`. Smoke It and TARS follow it. |
| Definition of Done | The project-wide checklist every PRD must pass, saved at `library/knowledge/private/standards/definition-of-done.md`. |
| TARS | The session manager for native Cloudroom threads. It starts work chips with `room-cli thread spawn`, watches progress and CI with native Loops, and writes no code. |
| CASE | TARS's adviser and read-only watcher of systems and CI. It answers PROCEED, SIMPLIFY, OVERKILL or ASK OWNER. |
| KIPP | The idea desk for new ideas that come up mid-build. It plans them, writes the PRDs and hands them to TARS. |
| Distillation | A cited summary retained in plugin distributions when raw research archives stay in source. |

For document paths and examples, see [Why the Library exists](../concepts/WHY-THE-LIBRARY.md). For current installable names and counts, see the [README catalog](https://github.com/legioncodeinc/vibe-coding-tools#what-ships).
