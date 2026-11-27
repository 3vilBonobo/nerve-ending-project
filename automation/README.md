# Local development automation

This is development tooling, excluded from Angular's public assets. It uses Node 20 and the installed authenticated Codex CLI, with no added dependencies or API key. Current authorization and implementation cover Checkpoint 00 only. No command authorizes 01, commits, publishing, installation or sandbox changes.

From the project root in PowerShell:

```powershell
npm run game:status
npm run game:dry-run
npm run game:evolve -- --checkpoint=00
npm run game:resume
npm run game:report
npm run game:playtest
npm run automation:test
node scripts/validation/validate-game.mjs --check
```

`game:dry-run` consumes no AI: it prints the one bounded protocol task, exact models/efforts, sandbox and budgets. `game:playtest` prints the actual-browser procedure; it does not fabricate a run. The pre-existing `game:validate` command is preserved; use its direct `--check` equivalent above to avoid regenerating historical reports.

The runner invokes `codex exec --ephemeral --json --sandbox read-only`, schema-constrained output, explicit model/effort and `approval_policy=never`, forcing ChatGPT authentication. Economy is gpt-6-luna/low; standard is gpt-6.1-sol/medium. These appeared in the local subscription model cache; a successful launch is stronger verification than the cache. No claim is made about monetary prices or remaining account usage. Escalation is disabled. Standard retries are budgeted but not automatically performed by this checkpoint's single probe.

The CLI's inherited restricted sandbox governs network access; this tool does not introduce a separate network firewall. A read-only workspace does not isolate private narrative from a browser agent. Blind playtesting is disabled until a verified tool and workspace boundary is available. Use assisted labeling meanwhile. Reusable roles are in prompts/roles.json; only the bounded protocol probe is wired into checkpoint 00. Future stage implementations must add reviewed tasks and deterministic acceptance gates, with owner authorization.

State is atomically replaced after meaningful tasks and before/after launches. Sessions record exact model/effort, output, event log, usage when exposed, exit code and failure category. A single-writer lock prevents overlapping runners. The baseline manifest detects changes outside automation before a launch; it never restores files. SIGINT/SIGTERM ends the child process tree and persists partial state. A forced kill can leave a lock/running session: verify no runner remains before manually removing run.lock; resume marks the interrupted session partial and stops rather than silently replaying it. Never overwrite user files during recovery.

Terminal checkpoint state makes evolve/resume no-ops. A different checkpoint argument is rejected. There is no automatic reset/restart after a usage limit. To resume incomplete work after a terminal PARTIAL/BLOCKED result, review the report and obtain owner authorization for the remaining work; preserve old state/output and deliberately update authorization/state after review. Do not delete state to conceal an exhausted budget. Completed checkpoint 00 always requires a new owner instruction before 01.

On this installation npm 11's PowerShell shim consumed the checkpoint flag and exposed it through npm_config_checkpoint; the runner checks both argv and that npm variable. Direct equivalent: `node scripts/automation/orchestrator.mjs evolve --checkpoint=00`. Wall time is conservatively measured from state initialization, including time between commands; idle time before a later resume counts too. Terminal state preserves the stopped measurement. Initial manual inspection before initialization is recorded separately as unmetered and cannot be silently treated as zero total project time.

Recovery captures a SHA-256 manifest of existing tracked/untracked source and docs, plus Git status. It is an integrity snapshot, not a full file backup; pre-existing user work must never be reconstructed from Git HEAD. No user changes are staged or committed.
