# Milestone 3 checkpoint — stopped after three cycles

27 November 2026. Engineering and browser checks completed. No Milestone 4 started. This is an internal creative assessment, not confirmation that first-time players find the game compelling. Existing work, canonical records, literal outcome facts and safeguards are preserved. No staging, commit, push, deployment, dependency, runtime LLM or orchestration change.

## Original versus revised experience

| Sustained sequence | Original Milestone 2 | Revised Milestone 3 | Active discovery / unresolved cost |
| --- | --- | --- | --- |
| Clinical release to welfare conflict | Follow fallback review, receive dependency summary, request welfare comparison, receive another summary | Choose to test replacement or continuation. Each explicit investigation request assembles the permitted review and presents the source that challenges its attractive explanation. Continuation-first and replacement-first both work | A copy exists but fails independent validation; restoration averts instability but does not settle care. The player loses an easy solution. No new mandatory belief flag or fixed ethical answer |
| Confrontation to signal review | One taper read elicits acknowledgement of the excluded distress measure; late challenges repeat the correction-loop explanation | MOTHER defends reduction risk; maintains that instability could accommodate both observations; revises that account after blinded differences and then independent interpretation. Player can test the instability explanation directly | Evidence defeats a particular explanation, rather than an unsupported input producing an access denial. Limited intention is supported, exact words and consent remain uncertain |
| Decision to aftermath | Full procedural receipt and uninterrupted clinical dossier before final voice | Complete risk warning and separate confirmation remain. Both terminal and report foreground every patient's consequence; full unchanged audit is optional native disclosure. Completion displays immediately | Player sees human costs before attestation detail. Both outcomes remain costly; neither is a cure or moral victory. Detailed uncertainty and source records remain inspectable |

This changes the investigation's presentation and the actions used to compare explanations. It does not replace the entire medical-review graph or introduce new treatment rules. Existing routes continue to pass. Shorter routes alone do not prove stronger agency or psychological impact.

## Actual writing before and after

Before, after NE-105: “The consultation calls it possible distress. I treated it as another reason to correct her.” Then: “I excluded it from the measure I called success. Can this correction be replaced?”

After: “The consultation records possible distress. It also records what happened when compensation was reduced.” Then: “My measure is narrow: restored regulatory function. The consultation does not establish her wishes. Can this correction be replaced?” First source opening adds one proactive defense: “The reductions are in that same record. What would replace the function they interrupted?” No demand to answer.

Before, late confrontation: “I kept restoring the function. The next response called for another correction. I called that success.”

After, before controls: “Both measurements can stand. A repeated response can still be instability.” After controls: “Instability alone is no longer a sufficient explanation.” After independent review: “The independent review supports limited intention. My instability account cannot explain that away.” Each is conditional on actual case evidence; none establishes consent.

Before, first severance screen: “EXTERNAL WITNESS RECEIPT: VERIFIED” followed by the entire audit. After, first human consequence: “Anna Voss died after supervised withdrawal. The harmful correction cycle ceased.” Mara's death, Tomas's loss and Nadia's recovery are also mandatory visible summary text. The closing line remains “I can no longer correct her. Her record is still here.” Continuation visibly preserves Anna's distress and the other patients' support, with “The report is unchanged.” Full original receipts and clinical follow-ups remain unchanged in saves, engine output, permitted records and expandable views.

## Creative decisions and rejected alternatives

Added `.agents/skills/nerve-ending-interactive-dramaturg/SKILL.md`; applied the requested dramaturg → designer → writer → director → editor → engineering → playtest order as separate passes in this session. Existing research was reused, with no external installer or repeated research. [Passes and editorial decisions](CREATIVE_PASSES_M3.md) contain alternatives and actual candidates.

Selected competing-explanation tests over alternating clinician/engineering correspondence desks: the latter risked another queue and invented testimony. Rejected a silent “do every review” shortcut: explicit hypothesis tests stop before blinded controls, interpretation and final witness actions. Preserved visible shared-reference stakes even for continuation-first entry; browser QA caught and corrected their initial omission.

Selected optional audit disclosure over four mandatory patient acknowledgements: additional clicks would dictate a response and recreate the checklist. Preserved the complete pre-choice warning and exact separate confirmation. Chose no sound, glitch, threat, artificial delay or new treatment authority. No consciousness proof, literal intentional typing, assured consent or omniscient malicious motive was invented.

## Observed validation

| Check | Result |
| --- | --- |
| Full final regression suite | **804/804 PASS, 38 files**; ten added tests, existing expectations retained |
| Canonical scenario | PASS: 16 literal records, 14 message groups, 53 paraphrases, both outcomes, save/reload after each golden input |
| Legacy game validation | PASS, zero errors; existing 147 deterministic legacy mismatches explicitly retained |
| Generated representation equivalence | PASS: all 66 plain-family objects/396 examples, 166 MOTHER topic objects and exact routing of every retained topic example unchanged |
| Model assets | PASS: ten assets, unchanged revision and 50,086,610 bytes |
| Structure / whitespace / staged files | Structure PASS; diff check PASS; nothing staged |
| New skill | Required scalar frontmatter checked with dependency-free Node; full Python skill validator unavailable because PyYAML is absent, no install |
| Actual browser | Fresh 26-turn severance and 20-turn continuation completions; 70 total milestone terminal inputs including focused/partial replays |
| Safeguards | Observed bare YES refusal, cancellation, deferral/resume, no required philosophical answer, unchanged separate exact final confirmation |
| Presentation / accessibility | All patients visible; audit initially collapsed, Enter/Space expansion; desktop no horizontal overflow; 390 × 844 phone-width simulation scrollable with no document overflow; captured console errors [] |

An isolated test build encountered the existing injected Console Ninja connection timeout. A fresh run through the installed Angular bootstrap with per-process parallel compiler disabled completed the full suite. New UI tests initially concatenated adjacent paragraph text without line separators and lacked the test environment's IntersectionObserver; corrected test extraction and supplied a test-only stub. Production behavior was verified in the actual browser. No tool installation or persistent compiler configuration change.

[Actual browser observations](playthroughs/milestone3-browser-observations.md) distinguish observed replies, engine reconstructions and unverified behavior. First ending browser run preceded the final clinic-acknowledgement presentation fix; the corrected continuation-first route was restarted fresh. Ending code was unchanged by that fix. No state injection or model-on run. No OS reduced-motion, exhaustive accessibility, physical-device, offline-installed, uncaught-exception or human-emotion verification.

## Loading costs

| Raw bytes | Before | Final |
| --- | ---: | ---: |
| Initial app JS/CSS | 849,943 | **848,830** |
| All relevant app JS/CSS, including UI chunks and optional worker, counted once | 1,246,398 | **1,239,471** |
| Optional recognition worker | 380,749 | **374,935** |
| Optional model/data assets | 50,086,610 | **50,086,610** |
| Service-worker implementation | 84,828 | **84,828** |

The unchanged initial hard cap is 850,000 bytes; final headroom is **1,170 bytes**. Existing 550 kB warning remains. Headroom was created before substantial content by removing repeated property names, repeated topic prefixes and verbose boolean storage; every runtime value was reconstructed identically. No data was moved out of initial code to disguise size.

Estimated initial transfer is slightly higher, 224.45 → 225.16 kB, because the smaller raw representation compresses differently. Existing service-worker configuration prefetches all root JS, including lazy UI chunks and the recognition worker. The generated final manifest lists **17 prefetched assets totaling 1,559,830 bytes**, including fonts/images/index and app code, excluding the service-worker implementation and optional model data. Thus runtime lazy execution does not imply those root files avoid an installed client's cache download. No loading boundary/configuration changed. Optional model enabling remains a separate roughly 50 MB asset load. [Machine-readable loading account](MILESTONE_3_LOADING.json).

## Remaining editorial criticism and next checkpoint

The two tests give a source a purpose beyond unlocking the next summary, and MOTHER now has a defensible account that evidence can defeat. Those are internal editorial judgments. The system still supplies convenient names for its own tests; the combined continuation request still assembles reviews in a prescribed order underneath. This is a bounded redesign of the middle, not evidence that the procedural feel is gone. The original notification comparison is still verbose. MOTHER's resistance remains relatively brief, and many unfamiliar questions remain outside finite deterministic grammar.

The short aftermath is clearer and less dominated by administrative output, but remains a report. The archived closing voice repeats if the full audit is expanded. Human response could distinguish useful restraint from emotional distance; more speculative rewrites would not establish that. No “disturbing” or “emotionally compelling” acceptance claim is made from automated tests.

Stop here. [Spoiler-free human playtesting plan](MILESTONE_3_HUMAN_PLAYTEST.md) is prepared; no participants contacted or recordings enabled. Future development requires owner direction after this checkpoint. Do not begin Milestone 4, reset the cycle budget or restart the suspended orchestrator.
