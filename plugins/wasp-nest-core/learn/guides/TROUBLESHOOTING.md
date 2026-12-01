# Troubleshooting a public Wasp Nest install

## A pack or Drone is missing

Check the current [pack catalog](https://github.com/legioncodeinc/vibe-coding-tools#what-ships) and confirm the relevant plugin is installed and enabled. Core can recognize an optional HighLevel task even when the `highlevel` pack is not installed. Install that pack before dispatching its Drone. If an older user-level agent has the same name as a plugin agent, compare them before deciding which one to disable or remove.

## A command is missing

Claude Code exposes plugin commands. Codex receives corresponding Stinger wrappers rather than a Claude-style commands directory. Invoke the wrapper skill or ask for the workflow by name. The [command guide](COMMANDS.md) identifies the owner; Core and each optional command owner carry their own readable procedure, and [Harness Capabilities](../reference/HARNESS-CAPABILITIES.md) lists the limits for each host.

## An optional Codex role is missing

Check the explicit `~/.wasp-nest/installed-plugins.json` selection and the actual package roots, required Core, matching versions and workflow prerequisites. Then check Core's trusted registration hook. A cached marketplace folder is not an enabled selection, and marketplace/UI installation alone is not proven to write the registry. Skill and command resolution after a Claude Code `/plugin install` falls back to Claude's own `~/.claude/plugins/installed_plugins.json` when the Wasp Nest registry is absent; Codex role registration still needs the explicit registry. The local installer records it automatically.

Use the matching installed Stinger when a native role is unavailable and report that limit. Do not copy a different plugin's role into place or invent a native selector.

## Onboarding did not prompt

Check whether `~/.legioncodeinc.lock` already marks home setup and whether `wasp-nest.lock` exists in the repository. The [onboarding hook](../../hooks/onboarding-session.mjs) checks them in that order and prompts only on supported local session surfaces. Cowork cannot write to your local home through this hook. Codex may require trusting its installed hook once through `/hooks`. You can still ask the Get Started Stinger to explain and run the consent-based process manually.

## The public README looks stale

The public README's pack table is generated from the built plugins on every source CI run, then checked in the CI preview. It reaches this public repository only through the owner's manual source release and the reviewed staging-to-main PRs. It does not rewrite public `main` after each CI run. Compare the [current public release](https://github.com/legioncodeinc/vibe-coding-tools/releases) with the version shown in [the README](../../README.md) before reporting drift.

## Every session asks you to run the doctor

Either the Interstellar Coding doctor has not passed on this machine yet, or the TypeSafe key is not set. Run `/interstellar-coding:doctor` and fix each FAIL line, for example `chmod 600 ~/.wasp-nest/.env.interstellar` or a missing `wasp-nest-core`, `data-and-ai-tools` or `code-audit-tools` plugin. The reminder also continues while the TypeSafe key is not set. Without it the compliance hook still runs its plain checks, only without Jev. To stop the reminder without TypeSafe, set `TYPESAFE_API_KEY=none` to opt out. To add the key, open `~/.wasp-nest/.env.interstellar` (Windows: `%USERPROFILE%\.wasp-nest\.env.interstellar`) in your own editor and set `TYPESAFE_API_KEY=`. Never paste the key into chat.

## A crew role did not take

Interstellar Coding records a session's role only when you type a crew command for that session. A line that starts with the command counts, bare (`/kipp`) or qualified (`/interstellar-coding:kipp`). The qualified form also counts anywhere after a space. A bare command in the middle of a sentence claims nothing, and neither does a command inside a code fence, inside text that the host or another session added, or in a prompt that names two roles. Type the command again on its own line. The claim is one private file per session under `~/.wasp-nest/interstellar-coding/sessions/` (or `INTERSTELLAR_CREW_DIR`); the [hook catalog](../reference/HOOK-CATALOG.md#pack-owned-hooks) has the full rules.

## The component validator cannot start Python

The validation hook runs `python3`, or `python` on Windows. It starts Python in the validator's own folder and passes the edited file as an absolute path. On Windows, that folder, not your repository, is where `python.exe` is looked up before `PATH`, so a `python.exe` in the edited repository is not picked up first. Put Python 3 on `PATH` and avoid relative entries in `PATH` or `PYTHONPATH`. The hook is advisory: when Python cannot run, the component is reported as unverified and the edit stays in place.

## A PRD is blocked by a contract

Read its `## Contract dependencies` section and the pinned `CTR-###` revision. A Draft or disputed term cannot be treated as accepted. [Execute a PRD](PRD-EXECUTION.md) explains how to route the decision to Contract Writing and keep unrelated work moving.
