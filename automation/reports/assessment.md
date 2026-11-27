# Checkpoint 00 — existing project assessment

Assessment date: 27 November 2026, Europe/Athens. All game behavior assessed here belongs to the existing uncommitted working tree; checkpoint 00 changes no gameplay implementation.

## Architecture and material already present

Angular 21, strict TypeScript, signals, CSS and browser-local persistence; no backend or runtime generative service. `engine/game.ts` dispatches normal inputs; `state/session.ts` owns UI interpretation, output playback, save and QA. `content/record-registry.ts` controls records; `story/continuation.ts` checks access. Optional pinned MiniLM recognizes authored intents locally, without generating replies or authorizing actions. Source and docs inventories cover 97 documentation files, 136 source files, 34 scripts at inventory time, 6 test fixtures and 23 public files. Hashes/Markdown headings are in repository-inventory.json. Generated/cache directories and Git internals were not semantically reviewed as narrative sources.

Fresh sessions use scenario 1.0/schema 6 with an event ledger, two supported outcomes, explicit human review, source comparisons, dependency/welfare analysis, independent controls/review and separate final confirmation. Legacy story/opening branches and older save keys remain. Public exploration includes corporate/personnel records, eight services, logs and three generic bitmap demos. Current working tree includes uncommitted Implementations 08/09: ordinary-language overlays, source callbacks, read-only comparison offers, report preview/submission, expanded journal and regression fixtures. Preserve all of these; a clean checkout would assess a different game.

## Authority and canon inventory

Use docs/narrative/README.md as the authority index, including its dated updates. Its older reference-only paragraphs do not negate its later explicit implementation authorizations. The generated canon-inventory.json identifies 28 narrative/handoff/gameplay sources with hashes and headings.

| Material | Current authority/role |
| --- | --- |
| MOTHER & Anna v0.3 | Established character/causal truth; retain WORKING/OPEN labels |
| Playable scenario v1.0 and Implementation 04 handoff | Fresh-session records, revelations, authority and endings |
| World/personnel v0.4 | Approved limited ordinary corporate projection; protected associations stay private |
| Infrastructure v0.5 | Approved bounded eight-service read-only projection; broader proposals remain provisional |
| Accepted Implementation 05 dialogue and corrections | Working ordinary conversation |
| Conversation bible/author pack v1.1 | Authorized proposed test-build anchors, subordinate to disclosure/scenario authority |
| Implementation 09 seven-file handoff | Existing uncommitted plain-language meanings, recognition/evaluation sources; preserve originals/status |
| CANON_CONFLICTS, narrative-audit, historical creative/flow reports | Findings and historical decisions; not independent canon promotion |
| Runtime scenario records, engine and state | Implemented projections to compare with sources, not authority to invent facts |

Established identity: curious amateur, ordinary corporate connection, MOTHER is one bounded operational intelligence; R-02 does not announce her. Anna is a responsible senior researcher, biologically alive and injured, not an uploaded mind. Her voluntary participation does not establish perpetual valid consent. Wider device risk stays a late moral concern, not a global catastrophe. Distinguish physiological continuity from welfare and objective facts from MOTHER's classification. Scenario v1.0 intentionally resolves earlier prototype authority/ending conflicts; do not reopen every historical OPEN field as a current blocker.

## Current gameplay diagnosis

Actual assisted/offline engine replay: baseline-engine.json/.md. Every input goes through runInput and save decode; no developer-state injection. Curious sequence: 21 turns, zero scenario events. Supported public sequence: 12 turns, two comparisons. Supplied known ending paths: 27/24 turns, severance/continuation reached. These are reachability checks, not browser or independent-player studies. The curious route deliberately did not accept the explicit YES offer; zero progress does not imply a mandatory clue is unreachable.

Ordinary exploration answers some questions clearly, shows source provenance and preserves protected information. However, exact wording still dominates conversational affordances: HELP promises ordinary words, while plausible navigation/help/refusal inputs can get identical generic replies. Reading sources and discussing a contradiction is separated from committing a comparison event. That is a useful agency boundary, but recognition and follow-up make the boundary hard to perceive. Requests about a later comparison can simply say to compare earlier sources, leaving the player unsure which observation remains unaccepted.

Dispatch evaluates serviceFact, investigationConversation, humanLanguage, sourceComparison and responsiveInvestigation before legacy/topic/scenario fallbacks. Multiple modules overlap on hints, sources and observations. `source-comparisons.ts` recognizes particular observed-difference formulations but not the tested synonym “These two records disagree.” `What should I look at?` misses the supported hint family; `What should I do next?` works. The engine acknowledges “Why is it still alive?” as a contradiction without establishing a comparison, while later steps require that event. This is a conversation/design boundary failure rather than a broken final ending reducer.

## Failure classes and uncertainties

Priorities and reproduction are in failures.json. Current evidence supports intent/follow-up gaps and progression discoverability friction. No uncaught engine error occurred in the 84 recorded turns. Tests and existing scenario validator pass; no current mandatory-clue dead end was demonstrated. No new canonical contradiction was established. Narrative quality concerns—administrative-review pacing, restricted late agency, whether MOTHER feels deliberately deceptive rather than procedurally bounded—are hypotheses for later playtesting, not proved defects. Keep privacy/ethical authority guards while testing those concerns.

Historical Implementation 09 evaluations report 31/132 useful unfamiliar single prompts offline and 56/132 with the optional model, despite 22/24 strict journeys. These numbers are historical evidence, not re-executed current results. The new baseline independently reproduces the same type of gap on a small documented sample. Do not equate this sample with unrestricted natural-language coverage.

## Verification and technical risks

Current run: 748 tests / 34 files passed; production build passed with 849.72 kB initial, 224.28 kB estimated transfer. The existing 550 kB warning remains; the existing 850 kB hard cap has approximately 0.28 kB headroom. No budget was changed. Structure check passes. Read-only legacy/game and scenario validators pass: 16 literal records, 14 message groups, 53 paraphrases, both outcomes, save/reload every golden-path input; actualLocalModel=false. The legacy validator reports 147 deterministic catalogue mismatches despite zero validator errors; that is limited legacy recognition coverage, not 147 crashes.

Initial browser navigation to http://127.0.0.1:42761/ timed out with net::ERR_CONNECTION_TIMED_OUT. The owner then supplied http://localhost:4200/, which worked. Six actual assisted terminal turns reproduced guidance, contradiction phrasing and refusal failures, then accepted YES to establish closure-compared in the visible journal. See playthroughs/baseline-browser.md for exact replies and keyboard/accessibility observations. Desktop viewport was 1632 × 1253 with matching document scrollWidth; the scoped console error query returned []. Improved questions was visibly OFF. No full browser ending, mobile check or blind play is claimed. No permissions/firewall/sandbox were changed. The first error page could not be rebound because its generated data URL was rejected by Browser Use policy; the successful test tab was closed and the first left to automatic temporary-tab cleanup.

Frontend assets contain authored answers and can be inspected by a determined player. Automation/source narrative documents remain outside public assets. Blind source isolation is unavailable and the blind role is disabled. No human enjoyment, measured play duration, exhaustive secrecy or complete narrative consistency is claimed.
