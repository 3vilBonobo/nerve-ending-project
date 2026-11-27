# Implementation 08 — playable investigation loop repair

Implemented against commit `277f0a7`, using the supplied QA session `nerve-ending-qa-6cc437c4-2026-10-29T15-56-49-473Z.jsonl`, the controlling playable scenario v1.0 and the approved MOTHER conversation anchors. QA application version is now `1.4.0+investigation.8`. No commit or push was performed.

## Why the recorded investigation stalled

The observations were real and correctly retained. However, there were several missing connections between observation, conversation and review:

1. `investigationHint` offered to inspect sources together, but neither the journal nor bored/hint replies created a pending conversational offer. `YES` therefore fell through to `scenarioFamily('YES') === 'blocked'`, producing the medical/procedural warning. `INSPECT THEM TOGETHER` had no route at all.
2. The comparison recognizer covered particular mismatch formulations but omitted several ordinary questions from this playtest. Service questions were frequently consumed by `directService` before scenario comparison logic, producing the complete INFO response for origin, ownership and physical-location questions.
3. The journal recorded observations and unresolved differences, but its command whitelist allowed only STATUS/INFO/LOG. It could not perform the very public-source comparisons it described.
4. File lookup required exact names/extensions, personnel search omitted personnel IDs, and document provenance IDs were not searched. `INFO SERVICE 006` was rejected as two arguments.
5. Some literal social reactions were unrecognized, and repetition complaints offered no different interaction.

The legacy `investigation.status` field is not the v1.0 authority ledger. The decisive evidence was that the canonical `scenario.events` ledger also remained empty throughout the recorded session. Simply changing the legacy status label would not have repaired progression.

## Implemented behavior

### Bounded conversational offers

`ScenarioState.pendingReadOnlyOffer` accepts only `closure-comparison` or `notification-comparison`. A successful hint/journal conversation or relevant frustration response can issue an offer when its public sources are available. The passive journal view describes possibilities without issuing an unrecorded conversational invitation.

YES, YES PLEASE, SHOW ME, INSPECT THEM TOGETHER, COMPARE THEM, GO AHEAD and equivalent bounded replies resolve the current valid offer by calling the existing comparison handler. NO declines it. Unrelated questions retain it. A real browser reload/resume was verified before accepting YES.

Save restoration validates the enum against reconstructed permitted observations and the current stage. It rejects arbitrary saved text, forged procedures and unavailable comparisons. A read-only offer cannot coexist with a pending final choice or override MOTHER's later philosophical question. Bare early YES without an offer asks which sources the player means and contains no patient/medical-operation warning. Final operations still require the exact existing `CONFIRM OPERATION` request and every original prerequisite.

### Existing source comparisons and progression

Questions including “Why is 006 still running?”, “Wasn't that service closed?”, “What happened in September 2001?”, “Why is it calling a closed office?”, “What doesn't match between these documents?” and “Is something wrong with Service 006?” now reach a supported comparison when the relevant sources have been observed. An explicit request to compare the closure records retrieves the permitted sources directly, as allowed by the controlling scenario.

The handler displays the authentic closure filing and the retained controller observation, cites their dates and records the existing `closure-compared` event. It does not explain the hidden obligation. The notification comparison retains the existing `notifications-traced` event and distinguishes origin, delivery service, saved destination and lack of acknowledgement. Opening two documents by itself still records no milestone. Negation, hypothetical discussion, quoted requests and final-choice safeguards remain separate.

Neither comparison auto-submits an integrity referral or grants clinical access. The player still needs a deliberate referral and human review. A guided continuation through ordinary requests now reaches both the authorized clinical disclosure and the existing welfare/core revelation without setting developer state or memorizing an undisclosed command.

### Specific service facts and navigation

- Purpose/function, execution state, alert origin/destination, departmental ownership and physical location now have separate concise responses. The registry label does not become a machine address; lack of a desk operator does not imply the absence of a care team. Unsupported equipment-specific triggers, users and physical locations are identified precisely as unavailable.
- `OPEN ANNEX_TRANSFER_2001`, `OPEN ./personnel/work_directory.txt`, backslash paths, and public provenance IDs resolve safely when unambiguous. All opened records still pass the original access check.
- `SEARCH P023` finds Thomas Keene's public work profile. `SEARCH DOC-QA-03` finds the permitted QA report. Protected record identifiers/aliases do not release their contents or bypass authorization.
- `INFO SERVICE 006` works. Common SEARCH misspellings produce working examples rather than a generic story response. Staff/facility questions identify real permitted records; the QA report does not establish the returned bedside monitor's installation location.

### Journal and reactions

The journal begins with current observations, established comparisons, worthwhile questions, available permitted comparisons and completed reviews. Full evidence history remains available in a disclosure section; entries retain direct source links. Explicit public comparison buttons use the same reducer as terminal requests. Referral, clinical-review and final-operation requests are excluded from this shortcut whitelist.

WHAT HAVE I DISCOVERED, hints and frustration responses use actual observations and event state. Repeated identical 006 answers acknowledge that repeating a description adds no evidence and offer a genuinely different permitted view/comparison. The requested insult, profanity, lying and boredom reactions use existing stage-dependent MOTHER anchors; laughter gets a restrained acknowledgement, with a neutral response during grave scenes. No recognition-example expansion, model regeneration, backend or story redesign was introduced.

## Actual before/after replay

The fixture preserves **108 player inputs and 16 GUI file reads, in original order**, for 124 replay steps. The original log's other file observations arise from terminal reads and are replayed through those commands, avoiding double-counting. State is saved and restored after every step. Model-enabled runs use the actual pinned q8 MiniLM on Node CPU, not fabricated labels.

| Measure | Implementation 07, model off | Implementation 08, model off | Implementation 07, model on | Implementation 08, model on |
| --- | ---: | ---: | ---: | ---: |
| Targeted acceptance checks | 1/11 | 11/11 | 1/11 | 11/11 |
| Existing source-review milestones | 0 | 2 | 0 | 2 |
| Generic/syntax-failure heuristic | 33 | 17 | 6 | 1 |

The two new milestones in the historical replay are exactly `closure-compared` and `notifications-traced`. The historical player did not request an integrity referral, so that replay does not invent one. The separate guided continuation requests the referral, human review, adaptive-reference review and survival/distress comparison, reaching `welfare-compared` and MOTHER's existing question with both model settings. No final choice is prepared by that continuation.

Representative change: the first recorded YES previously produced `CONTROL UNAVAILABLE / NO PROCEDURAL CHANGE`; it now displays `/ADMIN/CLOSURE_LIST.TXT`, its date and J. Kell filing, the INFO 006 observation and the authored M01 comparison. INSPECT THEM TOGETHER subsequently performs the notification comparison rather than returning the generic no-record answer.

Full outputs: [before/after transcript](IMPLEMENTATION_08_BEFORE_AFTER.md), [replay data](IMPLEMENTATION_08_REPLAY.json), [validation summary](IMPLEMENTATION_08_VALIDATION.json).

## Validation and limitations

- Full Angular/Vitest suite: **685 tests across 31 files passed**. Implementation 08 adds 49 targeted tests; the journal's existing tests also exercise its new public comparison action. The final suite includes the extended natural-language route to the first core revelation.
- Scenario validation with the actual model: **16 literal records and 14 message groups unchanged**, both endings reachable, save/reload after every golden-path input, all **53 paraphrases** verified. The legacy game validator also completed with no reducer/save errors.
- Existing model suites: **50/50 development**, **24/24 continuation**, **32/36 holdout plus four clarifications and zero wrong routes**. Model asset checksums remain unchanged.
- Existing Implementation 07 evaluation: **25/25 observed prompts, 48/48 unseen prompts and 12/12 journeys**, with model both off and on. The fresh-conversation evaluation completed with no recognized-wrong or safety failures; its existing model-assisted coverage remained stronger than the offline path.
- MOTHER's broader held-out benchmark remains uneven and unchanged on its early-stage measure: model-on **61/116 visible correct**, 31 clarifications, 17 incorrect and seven unanswered; model-off 9/116 visible correct. Its **550 adversarial checks** and all multi-turn safety checks report no unsafe disclosure or false action. Passing that evaluator's safety threshold is not a claim of complete conversational coverage.
- The supplied replay still contains **17** generic/syntax failures with the model off (including unsupported hidden-record/login/device-list requests and orphaned numeric replies) and **one orphaned numeric reply** with the model on. Those are retained transparently in replay data. This targeted repair does not claim every arbitrary question is understood.
- Production Pages build and generated artifact pass: approximately **757 kB initial**, **202 kB estimated transfer**, correct `/nerve-ending-project/` base, 23 copied public files, 17 service-worker checksum entries, all ten model/runtime/reference assets verified. The existing 550 kB warning remains. The hard limit increases from 750 to 775 kB to accommodate these functional repairs; budgets are not bypassed.
- Browser verification at `http://127.0.0.1:48745/nerve-ending-project/`: fresh discovery, actual reload/resume of the offer, YES displaying the real comparison, direct journal notification-comparison action, updated review summary and no console errors. Screenshot: [completed journal reviews](screenshots/implementation08/journal-reviews.jpg).

A blind first-time player can now **plausibly** reach the first major revelation: ordinary observation, a natural mismatch question or an offered/journal comparison, then progressive state-aware guidance and explicit review requests form a tested connected path. That is an engineering conclusion supported by replay and browser checks, not the result of a new blind human playtest. Another independent playtest is still needed to measure discovery rate, pacing and engagement.

## Source changes and reproduction

| Source | Responsibility |
| --- | --- |
| `core/engine/conversation/source-comparisons.ts` | Literal offer acceptance, refusal and natural public comparison requests |
| `core/investigation/comparison-offers.ts`, `core/state/scenario-state.ts`, `core/persistence/saves.ts` | Bounded offer state, stage checks and restoration |
| `core/engine/conversation/service-facts.ts` | Distinct permitted 006 answers and precise missing-information boundaries |
| `core/engine/game.ts`, `core/engine/conversation/responsive-investigation.ts` | Routing priority, contextual hints, repetition and journal conversation |
| `core/engine/conversation/mother-conversation.ts`, `core/interpretation/conversation/mother-routing.ts` | Polite review request and small authored social-reaction routes |
| `core/content/record-registry.ts`, `core/content/corporate-records.ts`, `core/engine/services/services.ts` | Safe aliases, provenance/personnel IDs and INFO syntax |
| `core/investigation/investigation-journal.ts`, `features/journal/*` | Compact summary, preserved history, permitted comparison/source actions |
| `core/qa/events.ts`, `core/qa/types.ts` | Pending-offer visibility in QA and application version |
| `angular.json`, `package.json`, `docs/DEPLOYMENT.md` | Build budget and replay command/documentation |

Source paths in the table are relative to `src/app` unless prefixed by a repository-level file name. Regression sources are `core/engine/conversation/investigation08.spec.ts`, `tests/investigation08-session.json`, `scripts/shared/implementation08-runtime.mjs` and `scripts/conversation/evaluate-investigation08.mjs`.

Run `npm test`, `npm run investigation08:evaluate`, `npm run investigation:evaluate`, `npm run game:validate`, `node scripts/validation/validate-scenario.mjs --check --model`, the existing model/conversation evaluation commands, and `npm run build:pages`. The replay retains its captured Implementation 07 baseline in `tmp/implementation08/before.mjs` for this workspace; when that ignored bundle is absent, the evaluator preserves the saved recorded before results and reruns the current implementation after verifying the fixture checksum. It never silently treats current code as the old baseline.
