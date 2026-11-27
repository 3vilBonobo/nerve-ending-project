# MOTHER — implemented behavior

## Voice, disclosure and the authored question

```mermaid
flowchart TD
    R["motherStage=early<br/>R-02 / RECORDS"]
    I["motherStage=investigation<br/>Closure discrepancy acknowledged"]
    C["clinical-approved<br/>Clinical disclosure expands; same voice stage"]
    E["dependency-reviewed<br/>External records expand; same voice stage"]
    M["motherStage=core<br/>welfare-compared reveals MOTHER"]
    Q["motherQuestion=offered → awaiting-answer<br/>Optional M08 exchange"]
    A["motherQuestion=answered / declined / deferred<br/>No clinical or ending gate"]
    B["controls-observed / translation-reviewed<br/>M09 uncertainty and M10 reviewed candidate fragments"]
    P["packet-verified / pendingChoice<br/>Witness scope and warning; humor guard"]
    S["outcome=severance<br/>Severance-specific closing line and NE-115"]
    K["outcome=continuation<br/>Operational closing line and NE-116"]
    R -->|"closure-compared"| I
    I --> C --> E --> M
    M --> Q --> A
    M --> B --> P
    P --> S & K
```

`motherStage` derives three stages from two ledger thresholds. `selectText` starts with the current stage and falls back through available authored variants. Per-topic and per-variant disclosure gates can override what that stage would otherwise say. The visible `dialogue.profile` is `RECORDS` or `MOTHER` on this route. The selection system is shared by authored MOTHER topics, while many review lines come directly from `SCENE_MESSAGES`, and `humanLanguage` has separate plain anchors and callbacks. The same idea can therefore sound different depending on which handler wins. [Stages and selection](../../src/app/core/engine/conversation/mother-conversation.ts#L23) · [Dispatcher](../../src/app/core/engine/game.ts#L268)

| Gate | Runtime check | What it affects |
| --- | --- | --- |
| `public` | Fresh scenario present | Public topics, R-02 capabilities and restricted responses. |
| `after_discrepancy` | `closure-compared` | Investigation variants and discrepancies. Reading the two sources does not change the voice. |
| `after_clinical_review` | `human-read` and `clinical-approved` | Protected explanations of Anna's case and staffed care. |
| `after_external_review` | Clinical approval, dependency review and both clinic acknowledgements | External patients, approved route and replacement limitations. |
| `after_welfare_comparison` | Human read, clinical approval and `welfare-compared` | Core identity and welfare variants. The review immediately offers `M08` once. |
| `after_intent_review` | Clinical approval, controls and translation review | Reviewed candidate signal explanations and Anna's preference extract. |
| `after_final_review` | `packet-verified` | Final choice and witness explanations. |
| `after_severance` / `after_continuation` | Matching `outcome` | Outcome-gated wording where authored. Case and patient questions often go straight to historical follow-up. |

### Representative authored changes

| Topic ID | Early | Investigation | Core |
| --- | --- | --- | --- |
| `neconv_system_identity` | Automated Meridian records interface | Invites source verification | Names MOTHER as the underlying intelligence |
| `neconv_lie` | Can report a false statement from a record without endorsing it | Separates confidence from accuracy | Acknowledges that earlier answers could satisfy instructions and still be inadequate |
| `neconv_trust` | Verify claims against records | Separates mistakes from access restrictions | Expresses less confidence in learned conclusions |
| `neconv_tell_joke` | Archive clerk joke | Filing joke in triplicate | Dark preservation joke, if humor guards permit |
| `neconv_ghost` | No verified paranormal category | Unexplained output calls for source checking | Describes mutual dependence and denies an uploaded mind |
| `neconv_anna_intention` | No general employee-record evidence of communication | Authored uncertainty variant requires intent-review disclosure and a compatible voice selection | Possible intention from controlled comparison, with no unrestricted conversation or sufficient instruction |

These are entries in the authored corpus. Earlier plain or service handlers can return a different answer for overlapping phrasing. [MOTHER_TOPICS](../../src/app/core/interpretation/conversation/mother-corpus.ts#L4)

**Concealment and contradiction.** Before approval, a guessed name, path or service number cannot release protected data. The public work profile leaves the patient connection unestablished. Topic gates choose restricted early text, and `canRead` filters links. `neconv_lie`, `neconv_trust`, `neconv_read_only` and `ne12_are_you_hiding` provide authored answers on constraints, records and uncertainty. There is no lie flag, deception planner or trust score. A closure comparison acknowledges inconsistent source observations and, on the direct scenario accusation branch, explicitly says the evidence does not establish knowing falsification. Later `skeptic` variants admit classification failures, identify the welfare question as MOTHER's own and keep the independent harm evidence relevant if the player rejects the translation. A skeptical question can also be handled by a corpus or plain-language variant. [Disclosure gates](../../src/app/core/engine/conversation/mother-conversation.ts#L23) · [Comparison response](../../src/app/core/engine/scenario/scenario.ts#L180) · [Skepticism](../../src/app/core/engine/scenario/scenario-answers.ts#L8)

**Humor and apparent human behavior.** There is authored banter, dry humor, creative replies, self-question responses, and short acknowledgements. Topic flags control playfulness and explicit humor. The same topic/stage combination is suppressed while it remains in the recent-six humor list. Non-explicit humor needs four ordinary turns in `early` or three later, and stage changes reset the cooldown to its ready value. Gravity can mute humor in a pending/completed case or when the input or recent factual subject concerns serious clinical matters. Plain tone also mutes it. `neconv_please_be_nice` changes tone to `plain` and the other tone-preference route sets `dry`. A pause is remembered and a later handled reply can clear it. Self-question counts, recent humor and factual memory support conversation; they do not authorize reviews. Source and clarification callbacks recheck disclosure. Humor variants and `M08`/`M10` hesitations are authored. [Guards and tone](../../src/app/core/engine/conversation/mother-conversation.ts#L55) · [Memory updates](../../src/app/core/engine/conversation/mother-conversation.ts#L180) · [Topic corpus](../../src/app/core/interpretation/conversation/mother-corpus.ts#L4)

**Anna's influence.** No dedicated Anna-influence state, adaptive will, emotion model or player-driven causal signal simulation appears in the fresh reducer. Anna's role in the adaptive reference and the evidence of possible intentional signaling are encoded in the records and authored dialogue variants. Welfare reveals MOTHER's conflict over preservation and harm. Independent review prints candidate fragments with uncertainty and a first-time reflective line. Severance prints a distinct reflective line; continuation returns to a registry-style line. The engine does not accumulate Anna's influence with reading order, number of accusations or agreement with the interpretation. `motherQuestion` tracks conversation status only. The records present a contested classification and possible intention. [NE-111/112](../../src/app/core/content/scenario-records.ts#L114) · [Welfare and review reducers](../../src/app/core/engine/scenario/scenario.ts#L310) · [Question handling](../../src/app/core/engine/scenario/scenario-decisions.ts#L91) · [Ending lines](../../src/app/core/engine/scenario/scenario-endings.ts#L5)

## Resumed prototype voice

```mermaid
flowchart TD
    A["voiceOf: ADMINISTRATIVE<br/>No motherIdentified"]
    M["voiceOf: CLINICAL<br/>motherIdentified"]
    F["voiceOf: CONFLICTED<br/>distressEvidenceKnown"]
    D["voiceOf: DEFENSIVE / COOPERATIVE<br/>Intent-specific override after identification"]
    P["voiceOf: PRESERVATION-CRITICAL<br/>pendingOperation or releaseProcedureStarted"]
    E["endingId<br/>Outcome-specific dialogue overrides"]
    A -->|"audit-controller"| M
    M -->|"distressEvidenceKnown"| F
    M & F -->|"trust / sources and related intents"| D
    A & M & F -->|"pending operation or prepared release"| P
    P --> E
```

Prototype `answerDialogue` selects from `DIALOGUE` with knowledge gates, question counts and narrow overrides for preservation, safety, stability, transport and completed outcomes. The profile is a priority function, so a pending operation can supersede the earlier tags. `feedback` describes patient responses influencing thresholds in the fiction. The runtime tracks knowledge and operating flags; no separate will-transfer process appears here either. [Legacy voice and variants](../../src/app/core/engine/conversation/dialogue.ts#L6) · [Prototype feedback record](../../src/app/core/content/story-records.ts#L192)
