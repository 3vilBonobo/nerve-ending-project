# Author review guide

Start with the [progression overview](GAME_PROGRESSION_OVERVIEW.md). Follow the two branches after `closure-compared` until they meet at `clinical-approved`, then follow the shared route to the final choice. The [investigation paths](INVESTIGATION_PATHS.md) show where a source read, comparison, human request and final confirmation do different work.

Open [the transition registry](NARRATIVE_TRANSITIONS.csv) and use **AUTHOR DECISION** and **PROPOSED CHANGE** for your notes. Keep the transition ID when you refer to an entry. The first decision points to examine are `V1-CLOSURE`, `V1-AUDIT-QUEUE`, `V1-CLINICAL` and `V1-WELFARE`. These mark the shift from reading sources to establishing findings, requesting human review and hearing MOTHER's core voice.

For any proposed change, identify the evidence the player can actually encounter, the action the player takes, the event or response you want it to produce, and which records or opportunities should follow. Use the [decision code map](DECISION_CODE_MAP.md) to distinguish changes to wording and recognition from changes to authority, events, file access or save restoration. Use the [MOTHER map](MOTHER_BEHAVIOR_MAP.md) when a change involves what she knows, what she says, or how the system represents Anna. Treat the [bottleneck audit](BOTTLENECK_AUDIT.md) as a list of current behaviors you can annotate.

When reviewing an ending change, include its preview, exact confirmation, cancel/defer behavior, restored pending state and outcome-only follow-up. Keep fresh and resumed prototype proposals separate if they concern different rules.

## Audit scope and verification

The seven files document the local working tree including modified and untracked runtime sources. Exact code references are a snapshot. In-memory engine probes ran both fresh ending fixtures with save/decode after each turn, all three retained prototype fixtures, and the recorded 124-step investigation with fallback and reload. Additional checks exercised explicit comparison without prior reads, referral before trace, the two-step report preview, clinic acknowledgements versus file access, incomplete signoffs, exact confirmation and deferral. Browser rendering, optional-model behavior and independent player discoverability were outside these checks.
