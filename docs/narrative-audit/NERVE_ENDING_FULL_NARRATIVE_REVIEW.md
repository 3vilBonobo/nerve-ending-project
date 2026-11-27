# NERVE ENDING — Full narrative and progression review

**Read-only source audit.** This review documents the implemented local working tree on `master` at `277f0a7`, including the uncommitted Implementation 08/09 investigation and language changes. It contains spoilers for every outcome. Source references are repository paths and line numbers from that snapshot.

Fresh sessions follow the v1.0 case ledger and have two endings. Resumed prototype saves use a separate permission and operation system with three retained outcomes. The review keeps those paths separate.

## What to review first

1. **From evidence to finding.** A file read can add an observation. A comparison can establish a finding. The explicit closure and notification comparison requests can also fetch their own sources. These distinctions matter when deciding what the player must discover independently.
2. **From finding to human involvement.** The direct integrity referral needs the closure finding. The conversational preview needs both early findings and a separate send. Both converge at a clinical review request that needs accepted intake and the notification trace.
3. **From human involvement to MOTHER's change.** Clinical approval reveals Anna's patient identity and the staffed care team. The welfare comparison changes MOTHER's voice stage and offers the optional question. The source expresses Anna's possible influence through records and authored variants. It has no dedicated Anna-influence state.
4. **From interpretation to choice.** The shared readiness sequence requires independent interpretation, four signoffs and packet verification. The final previews lead to separate outcomes through exact confirmation. The player attests to source integrity on the severance branch; authored staff actions carry out the medical procedure.

The diagrams are included as editable Mermaid source. The registry is included as CSV, with **AUTHOR DECISION** and **PROPOSED CHANGE** empty. This document contains the audit itself. Repository links identify supporting source for inspection when the checkout is available.

## Contents

1. [Game progression overview](#game-progression-overview)
2. [Investigation and evidence paths](#investigation-and-evidence-paths)
3. [MOTHER behavior map](#mother-behavior-map)
4. [Bottlenecks and discoverability](#bottlenecks-and-discoverability)
5. [Decision code map](#decision-code-map)
6. [Narrative transition registry](#narrative-transition-registry)
7. [Author review guide](#author-review-guide)

## Game progression overview

Spoilers for all outcomes. This audit follows the local working tree on `master` at `277f0a7`, including uncommitted Implementation 08/09 sources. The fresh `scenario.version === "1.0"` ledger and the resumed prototype `GameState` have separate authorities, dialogue and outcomes. Diagram labels show runtime identifiers. The short IDs before Mermaid brackets are local to each diagram.

```mermaid
flowchart TD
    Start["newGame / initialScenario<br/>06 Nov 2003 · R-02 records connection"]
    Browse["accessibleFiles / serviceRegistry<br/>Public records, personnel, eight services and demo images"]
    Obs["observeSource<br/>Read or retrieve dated sources"]
    Compare["closure-compared<br/>Establish closure versus execution"]
    Trace["notifications-traced<br/>Trace 006 → 003 → retired EXT 214"]
    Intake["audit-queued → audit-accepted<br/>Submit integrity referral"]
    Human["human-read → clinical-approved<br/>Request authenticated clinical review<br/>Requires intake AND trace"]
    Clinics["harbor-acknowledged / elm-acknowledged<br/>Two clinic receipts"]
    Dep["dependency-reviewed<br/>Shared adaptive reference; D extracts"]
    Welfare["welfare-compared<br/>Survival vs distress; E extract; core voice"]
    Controls["controls-observed<br/>Blinded observations, raw view or repeat"]
    Review["translation-reviewed<br/>Independent interpretation; F extracts"]
    Signs["marsh-signed / navarro-signed / patel-verified / onsite-staff-acknowledged<br/>Readiness; NE-113"]
    Packet["packet-verified<br/>Risk review verifies source packet; NE-114"]
    Support["pendingChoice=continuation<br/>Maintain support preview"]
    Witness["pendingChoice=severance<br/>Submit witness preview"]
    Later["deferred / CANCEL<br/>Continue reviewing"]
    Cont["continuation-confirmed → continuation<br/>Support stays active; NE-116"]
    Sev["witness-attested → human-procedure-executed → severance<br/>Staff withdraw support; NE-115"]
    Start --> Browse --> Obs --> Compare
    Browse -->|"explicit comparison fetches its sources"| Compare
    Compare --> Trace --> Human
    Compare --> Intake --> Human
    Human -->|"C extracts; Anna's patient identity and human care team"| Clinics
    Human -->|"dependency or fallbacks request fetches both receipts"| Dep
    Clinics -->|"dependency or fallbacks request still required"| Dep
    Dep --> Welfare --> Controls --> Review --> Signs --> Packet
    Packet --> Support & Witness
    Support & Witness --> Later
    Later --> Packet
    Support -->|"CONFIRM OPERATION"| Cont
    Witness -->|"CONFIRM OPERATION"| Sev
```

- The human review, dependency review, full signature review and severance confirmation each write several events during one turn. Their internal order is represented by arrows within labels. Separate incoming edges to the human review are jointly required.
- `motherQuestion` is optional after `welfare-compared`. `controls-repeated` is optional after or alongside `controls-observed`. Neither joins the ending prerequisites.
- Both outcomes retain ordinary and earned records, release one exclusive follow-up and lock further intervention. `caseOperating` projects Anna alive, clinical support active and 006 running for continuation, and all three false for severance. The authored follow-ups give the patient-specific effects.
- `caseMilestone` moves the displayed `CASE_CLOCK` from 06 Nov 02:14 to 06 Nov 03:12 on intake, 06 Nov 18:20 on clinical approval, 07 Nov 11:40 on either clinic acknowledgement or dependency review, 07 Nov 22:10 on welfare comparison, 08 Nov 15:30 on translation review, 08 Nov 16:05 on packet verification and 11 Nov 09:00 on an outcome. These jumps follow events, with no elapsed-time trigger. [Clock and access rules](../../src/app/core/state/scenario-state.ts#L124)

The welcome introduces the setting, the player's role and a field guide. The player can enter directly. Login presents a neutral R-02 connection with `HELP`, public files and the service interface. [Welcome chapters](../../src/app/features/welcome/welcome.ts#L12) · [Terminal greeting](../../src/app/core/engine/game.ts#L28)

### Resumed prototype

```mermaid
flowchart LR
    Old["decodeLegacySave / newLegacyGame<br/>Retained prototype state"]
    Open["closure-discrepancy → handover-provenance<br/>Two evidence-backed answers"]
    Audit["archiveAuditAccess → site6Known<br/>Read-only service audit"]
    Clin["clinicalRecordAccess<br/>AV-06 / Anna Voss"]
    Route["bridgeOperationsAccess<br/>Preservation, feedback and recovery routes"]
    Mercy["MERCY_PROPAGATION<br/>Release; depot transmission or local queue"]
    Cont["CONTAINMENT_CONTINUATION<br/>Isolate relay; continue preservation"]
    Sev["SEVERANCE_COSTLY_COMPASSION<br/>Revoke, isolate, verify and release"]
    Old --> Open --> Audit --> Clin --> Route
    Old -->|"qualifying migrated progress"| Audit
    Route --> Mercy & Cont & Sev
```

## Investigation and evidence paths

These diagrams describe fresh v1.0 unless labeled prototype. A successful source read may add an observation, a comparison may add a finding, and a request may submit work or change authority. In the tables, a source shown as a link is a lead. The engine can also retain a source when an authored answer retrieves it without opening the document window.

### 1. Public investigation and notification trace

```mermaid
flowchart TD
    Index["accessibleFiles / search / DIR<br/>Public records and source links"]
    A["authorization<br/>2001 closure filing"]
    R["register<br/>Saved monitor state"]
    I["STATUS / INFO:006<br/>Retained controller observation"]
    F["comparisonReady<br/>closure-006 AND running-006"]
    O["pendingReadOnlyOffer=closure-comparison<br/>Terminal journal, hint or contextual reply"]
    C["closure-compared / hypotheses.closure<br/>M01 or plain comparison"]
    L["LOG:003 / LOG:006 / call / maintenance<br/>Router, origin, old desk and no acknowledgement"]
    T["routingReady<br/>destination-214 AND retired-desk AND unacknowledged"]
    N["pendingReadOnlyOffer=notification-comparison<br/>After closure comparison"]
    E["notifications-traced / hypotheses.routing<br/>M02 or plain trace"]
    B["fragment<br/>Backup identifiers; optional"]
    Index --> A & R & I & L
    Index -->|"ledger → recover"| B
    A & R --> F
    I -->|"alternative to register; still needs authorization"| F
    F --> O -->|"accept comparison"| C
    F -->|"matching discrepancy wording"| C
    Index -->|"COMPARE SERVICES fetches authorization and INFO:006"| C
    L --> T
    B -->|"can supply unacknowledged; other facts still needed"| T
    T & C --> N -->|"accept trace"| E
    C -->|"TRACE NOTIFICATIONS fetches all four sources"| E
```

| Source or location | Access and finding | Supported action and result |
| --- | --- | --- |
| `readme` in `/SYSTEM`, ordinary file browser, public `corporate-profile`, `equipment-qa` and `work-directory` | Public orientation, company history, products and work roles. Anna `P025` is publicly a researcher. | Browse, ask about people or places, use profile or source follow-ups. Journal can remember people and places. Employment alone grants no medical link. |
| `company` office notice and `annex-transfer` in `/ADMIN` | Public closure and transfer context for the Providence Operations Annex. Meridian continues trading. | Ask why the office closed or open the notice. Provides dates and location context. `company` has no `closure-006` fact. |
| `authorization` `/ADMIN/CLOSURE_LIST.TXT` | Public 18 Sep 2001 filing with Service 006 in the closure batch and J. Kell named. | Open or retrieve for `closure-006`. Ask who signed or compare with later execution. The directory identifies Julian Kell's work role. The sources do not establish that he knowingly lied. |
| `register` `/OPERATIONS/SERVICE_REGISTER.DAT` | Public saved monitor from 06 Nov 02:10. It supplies `running-006` and `destination-214`. | Open to satisfy the running fact for comparison readiness. The saved record does not set `liveService006Observed`. The comparison retrieves a separate controller snapshot. |
| `STATUS`, `INFO:006` and `LOG:004` in service commands | Public service listing/retained 02:14 observation shows 006 running. Service 004 provides a confirmed-stop contrast. | `STATUS` or `INFO 006` sets the controller observation flag. Ask for a stop-event comparison to see how 004 differs. Other routine service views are chiefly context. |
| `status-log` `/OPERATIONS/STATUS_LOG_2003.TXT` and `LOG:006` | The 02 Nov stop/restart is historical. The permitted log also shows scheduled alerts without acknowledgement. | Ask about the restart or read the saved log. No restart action or causal diagnosis follows. `LOG:006` retains routing facts. |
| `LOG:003` and `LOG:006` | Public retained events. 006 originates the alert, 003 attempts delivery. | Inspect logs or ask about origin/destination. Compare the two services to establish routing when the request reaches the trace route. |
| `call` `/OPERATIONS/CALL_QUEUE.LOG` and `maintenance` `/OPERATIONS/SHIFT_HANDOVER.TXT` | Public saved destination, no answer and removed desk phone. E. Lin's profile explains the work role. | Ask about the desk, caller, handover or whether someone answered. Questions may retrieve sources. A comparison adds the trace. Neither a saved destination nor an unanswered alert proves there was a phone or an absent clinical team. |
| `ledger` `/ARCHIVE/HANDOVER_006.REF` and `fragment` `/ARCHIVE/HANDOVER_006.BAK` | The public reference points to a local copy. The fragment is locked until recovery. Partial `0417` and `BRIDGE-02` occur in the backup. | `RECOVER BACKUP` or `OPEN backup` loads and opens the copy. Ask about the identifiers for bounded provenance. Fresh `bridge` is legacy-only. No case event, credential or further identifier chain follows. |
| Equipment QA, ordinary services and `BITMAP_FILES` | Public background. The returned monitor lacks an installation identity. The images are generic demos. | Search, open, inspect, zoom and ask ordinary questions. No case dependency. |

An affirmative comparison can perform its own reads even on turn one. Contextual comparison needs the appropriate observed facts or a pending source offer. The journal tags comparison buttons with `COMPARE SERVICES` or `TRACE NOTIFICATIONS`, then submits an authored sentence for the same reducer. A source offer may instead open an original/profile or display a service result. A bare agreement without an applicable offer asks for clarification or routes to an active MOTHER question. Decline can dismiss a comparison without making the finding. [Observations](../../src/app/core/investigation/observations.ts#L13) · [Offers](../../src/app/core/engine/conversation/source-comparisons.ts#L8) · [Plain-language delegation](../../src/app/core/engine/conversation/human-language.ts#L94)

The initial registry shows `001` Contract Support, `002` Equipment Register, `003` Message Router, `004` Billing, `005` Building Sensors, `006` Continuity Monitor, `007` Records Access and `008` Archive Index. The primary case uses 006 and 003. Billing's completed stop is a contrast. The other service views give company context. `INFO` and `LOG` without a number ask for an ID. The archive also exposes `demo-employee-bitmap`, `demo-equipment-bitmap` and `demo-room-bitmap`. [Service data](../../src/app/core/content/service-records.ts#L25) · [Service syntax](../../src/app/core/engine/services/services.ts#L44) · [Bitmap registry](../../src/app/core/content/bitmap-records.ts#L15)

### 2. Referral, first clinical access and dependency

```mermaid
flowchart TD
    C["closure-compared<br/>Direct route needs this finding"]
    N["notifications-traced<br/>Second finding"]
    P["reportPreviewReady<br/>Plain-language preview"]
    A["audit-queued → audit-accepted<br/>M03 or plain intake reply"]
    R["receipt / CHECK REPORT<br/>Reads intake, human read and release status"]
    H["human-read → clinical-approved<br/>M04 Marsh correspondence and M05 case N4-17"]
    X["harbor-acknowledged / elm-acknowledged<br/>Independent liaison receipts"]
    D["dependency-reviewed<br/>M07 plus fallback explanation if requested"]
    C --> N
    C -->|"REPORT DISCREPANCY"| A
    C & N --> P -->|"SEND REPORT with valid preview"| A
    P -->|"decline clears preview"| N
    A --> R
    A & N -->|"REQUEST CLINICAL REVIEW"| H
    H -->|"CONTACT HARBOR or CONTACT ELM"| X
    H -->|"REVIEW ADAPTIVE REFERENCE or REVIEW FALLBACKS"| D
    X -->|"same review request still needed"| D
```

The report preview requires both findings and neither a pending final choice nor an outcome. A first `SEND REPORT` without the preview invokes the preview path. Intake and authenticated human read occur on different requests. `CHECK REPORT` only reads status. Clinical approval releases the five C records in one step. The authored exchange represents authenticated correspondence in the simulation. The player cannot contact an unrestricted operator or operate equipment. The dependency/fallback handler itself records both clinic acknowledgements before the review event. Individual contacts grant their own acknowledgement and can change the clock before the D files are released.

### 3. Welfare, controlled observations and interpretation

```mermaid
flowchart TD
    D["dependency-reviewed<br/>NE-107 through NE-110"]
    W["welfare-compared<br/>M06; NE-111; core identity"]
    O["motherQuestion=offered<br/>M08 invitation"]
    Q["motherQuestion=awaiting-answer<br/>M08 question about successful care"]
    Ans["motherQuestion=answered / declined<br/>Optional reply or refusal"]
    Def["motherQuestion=deferred<br/>DEFER DECISION"]
    B["controls-observed<br/>M09 blinded comparison or raw measurements"]
    R["controls-repeated<br/>One alternate stored contrast"]
    T["translation-reviewed<br/>M10; independent physicians; NE-102 and NE-112"]
    D -->|"COMPARE SURVIVAL AND DISTRESS"| W
    W --> O
    O -->|"YES / GO AHEAD"| Q
    Q -->|"bounded free-text answer or NO"| Ans
    O -->|"NO"| Ans
    O & Q --> Def
    Def -->|"affirmative prompt response"| Q
    W -->|"RUN BLIND CONTROLS / VIEW RAW COMPARISON / REPEAT CONTROLS"| B
    B -->|"optional REPEAT CONTROLS"| R
    B -->|"REQUEST INDEPENDENT REVIEW"| T
```

`M09` distinguishes instrumented response from translation. Blinding and silence controls leave false positives possible. `M10` presents the candidate fragments and independent medical review, with uncertain wording and no consent established by the test. Skepticism can retrieve a response without setting `controls-observed` or blocking progress. The player's answer to MOTHER changes question status and a reply, with no resulting treatment authorization or stored interpretation field.

### 4. Readiness, risk packet and the two endings

```mermaid
flowchart TD
    T["translation-reviewed<br/>Independent interpretation complete"]
    M["marsh-signed<br/>Attending physician"]
    N["navarro-signed<br/>Independent physician"]
    P["patel-verified<br/>Physical interlock"]
    S["onsite-staff-acknowledged<br/>Full signature family only"]
    F["scenarioCanRead: NE-113<br/>All four readiness events"]
    R["packet-verified<br/>All four, both clinics and originalSources pair"]
    A["pendingChoice=continuation<br/>M12 · MAINTAIN SUPPORT"]
    B["pendingChoice=severance<br/>M13 · SUBMIT SEPARATION WITNESS"]
    C["pendingChoice=undefined<br/>CANCEL or DEFER DECISION"]
    X["continuation-confirmed / NE-116<br/>Follow-up through 11 Nov"]
    Y["witness-attested → human-procedure-executed / NE-115<br/>Follow-up through 11 Nov"]
    T -->|"SHOW SIGNATURES adds all four"| M & N & P & S
    T -->|"individual commands"| M & N & P
    M & N & P & S --> F
    F -->|"REVIEW RISKS or routed risk question; opening NE-113 is optional"| R
    R --> A & B
    A & B --> C
    C --> R
    A -->|"exact CONFIRM OPERATION"| X
    B -->|"exact CONFIRM OPERATION"| Y
```

Partial signatures are displayed as pending. Forecasts are available after `dependency-reviewed`. `REVIEW RISKS` attempts packet verification after interpretation and only succeeds once all ledger prerequisites are present. `CONFIRM OPERATION` checks the pending choice, packet, translation and readiness again. Bare agreement cannot confirm. Either preview can replace the other. `DEFER DECISION` clears the preview and continues existing support; `RESUME REVIEW` clears deferral. Deferral is advisory, so preparing a fresh choice can also clear it.

#### Protected evidence index

All paths below are virtual client paths from [SCENARIO_FILES](../../src/app/core/content/scenario-records.ts#L3). `OPEN <ID>`, the title/path, or a permitted file link opens the record. No protected document read is a v1.0 event prerequisite. These reads add authorized extracts to the observation ledger. Related questions may yield summaries, while the review requests above write events.

| ID and location | First access | What the record establishes and how it connects |
| --- | --- | --- |
| `NE-101` `/RESEARCH/NEURAL/PROTOCOL_95_SUMMARY.TXT` | `clinical-approved` | Voluntary limited motor-assist protocol with an electrical abort and separate scope for broader adaptation. Ask about consent and the experiment. |
| `NE-103` `/RESEARCH/NEURAL/N4_1996_EVENT.TXT` | `clinical-approved` | Voss authorized a broader demonstration outside the validated envelope. Initial improvement, divergence and abort. Ask what happened or compare with the emergency extract. |
| `NE-104` `/CLINICAL/REVIEWS/VOSS_1996_EMERGENCY.TXT` | `clinical-approved` | Abort ended stimulation, injury persisted, temporary adaptive compensation prevented immediate death. Ask about emergency stop or why support resumed. |
| `NE-105` `/CLINICAL/REVIEWS/TAPER_CONSULT_1997.TXT` | `clinical-approved` | Two failed reductions and ambiguous distress signs. Reading supports understanding the welfare review. The `welfare` family still requires dependency review. |
| `NE-106` `/CLINICAL/OPERATIONS/CARE_ASSIGNMENT_2003.TXT` | `clinical-approved` | Marsh, nurses Dana Wren and Pauline Cross, equipment custodian Amir Patel and continuing care. The Annex desk is separate. Ask about the care team or request the doctor's report. |
| `NE-107` `/ENGINEERING/NEURAL/REFERENCE_EXTRACTION_REVIEW.TXT` | `dependency-reviewed` | A 2001 copy reproduced earlier parameters but failed independent revalidation. A frozen copy is unvalidated as an evolving reference. `REVIEW FALLBACKS` exposes this material and can itself advance the review. |
| `NE-108` `/ENGINEERING/NEURAL/REFERENCE_LINEAGE.TXT` | `dependency-reviewed` | Three approved controllers receive signed updates over a bounded clinical route. Local operation and human control remain. No alternative reference action is offered. |
| `NE-109` `/CLINICAL/EXTERNAL/HARBOR_REACH_SUMMARY.TXT` | `dependency-reviewed` | Mara Hales risks severe deterioration or death. Tomas Ibarra is expected to survive with loss of assisted function. `REVIEW RISKS` presents forecasts. |
| `NE-110` `/CLINICAL/EXTERNAL/ELM_VALE_SUMMARY.TXT` | `dependency-reviewed` | Nadia Bellamy risks serious recurrence and hospitalization. `REVIEW RISKS` presents the forecast. |
| `NE-111` `/CLINICAL/REVIEWS/VOSS_WELFARE_CONSULT.TXT` | `welfare-compared` | Marsh disputes MOTHER's use of distress-linked activity as a correction target. Subjective experience remains uncertain. Leads to optional dialogue and controls. |
| `NE-102` `/CLINICAL/REVIEWS/VOSS_PREFERENCE_1995.TXT` | `translation-reviewed` | Anna requested independent reassessment for harmful treatment and distinguished research participation from treatment consent. No separate player decision is read from this file. |
| `NE-112` `/CLINICAL/REVIEWS/INTENT_VALIDATION.TXT` | `translation-reviewed` | Blinded observations support possible intentional signaling. Candidate language is MOTHER's interpretation. Skepticism remains compatible with clinical review. |
| `NE-113` `/CLINICAL/REVIEWS/CONTINGENCY_AUTHORIZATION.TXT` | Four readiness events | Marsh and Navarro approve supervised withdrawal as permissible, Patel verifies the interlock, staffing matters and continuation remains available. No independent medical authorization action for the player. |
| `NE-114` `/AUDIT/WITNESS_PACKET_2003.TXT` | `packet-verified` | Retained early sources match the authorized digest. Explains witness scope and the two available plans. Requesting a plan is separate from reading. |
| `NE-115` `/AUDIT/OUTCOME_SEVERANCE.TXT` | `outcome=severance` | Anna dies after supervised withdrawal. Mara dies after deterioration, Tomas survives with functional loss, Nadia survives a treated recurrence in inpatient care. Shared valid updates cease. Historical follow-up. |
| `NE-116` `/AUDIT/OUTCOME_CONTINUATION.TXT` | `outcome=continuation` | Anna remains dependent with distress-linked activity. Three external patients retain current assistance, with no new acute incident for Mara or Nadia in the window. Reassessment remains open in the fiction. Historical follow-up. |

### 5. Prototype saves

```mermaid
flowchart TD
    C["closure-discrepancy<br/>Service state + filing + handover requirement"]
    P["handover-provenance<br/>fragment + bridge; answer in one or more turns"]
    O["originEstablished<br/>Preservation controller via BRIDGE-02"]
    B["releaseBoundaryEstablished<br/>Transfer accepted; release withheld"]
    A["archiveAuditAccess<br/>Read-only delegation"]
    S["audit-service → site6Known<br/>Site 6 obligation"]
    I["search-clinical-index → clinicalRecordAccess<br/>Anna / AV-06 and protected records"]
    M["audit-controller → clinicalReadOnlyDiagnostics<br/>MOTHER identified"]
    D["connect-diagnostics → annaAliveKnown<br/>Warning and confirm"]
    F["compare-records → feedbackLoopKnown<br/>Incident, distress, restoration"]
    R["review-routes → bridgeOperationsAccess<br/>Recovery policy and vendor procedures"]
    C -->|"distinguish approval from release"| P
    P --> O & B
    O & B --> A
    A --> S --> I
    I --> M --> D
    I --> F
    D & F --> R
```

- `STATUS` or saved monitor/restart record supplies service-state evidence. The closure filing or bounded legacy question can supply the approval observation. The receipt, backup or bounded question supplies the missing handover requirement. The provenance step needs the backup and `bridge` viewed, with `CHECK BRIDGE STATUS` counting as a view. Prompt, explain, defer, resume, incorrect and partial states are distinct.
- After delegation, `audit`, `disposition`, `hold-policy`, `clinical-register`, `obligations`, `lin-mail` and `n-series` provide Site 6 and hold context. `REQUEST SERVICE AUDIT` explicitly grants `site6Known`. The operation's hints also mention reading facility records, but the current shared `inspectFile` does not apply `reveals` metadata. The clinical index requires the actual knowledge flag.
- `voss`, `project-note`, `trial`, `incident`, `patient` and `personal-note` contextualize Anna and the experiment. `rao`, `trace`, `weaning`, `distress` and `feedback` describe ambiguous distress and restoration. `controller` and `counters` require read-only diagnostics permission. Actual `annaAliveKnown` and `feedbackLoopKnown` are granted by the operations shown above in a clean run.
- `service-map` and `recovery-handoff` explain limited recovery transport, with the latter requiring `feedbackLoopKnown`. The route review grants vendor/operation records `field-support`, `compatibility`, `depot-queue`, `risk`, `isolation`, `revocation` and `release`. `INSPECT QUEUE` returns current transport status. `REVIEW SAFETY` and `REVIEW RELEASE` supply knowledge flags. Opening `revocation` is explicitly checked as a viewed-file prerequisite for first vendor revocation.

```mermaid
flowchart TD
    R["review-routes / bridgeOperationsAccess"]
    S["review-safety → externalRiskKnown"]
    P["review-release → prepare-release<br/>clinicalReleaseAuthorization; Anna alive required"]
    B["restore-bridge → test-route<br/>Optional live depot route and queued package"]
    I["isolate-bridge → verify-isolation<br/>Temporary closure and check"]
    V["revoke-vendor<br/>Risk known plus viewed revocation or existing admin permission"]
    U["restore-isolation<br/>Temporary isolation reversed while credentials valid"]
    A["release-patient → MERCY_PROPAGATION<br/>Confirmed; valid credentials; support active"]
    C["contain-site → CONTAINMENT_CONTINUATION<br/>Confirmed; Anna remains supported"]
    X["controlled-release → SEVERANCE_COSTLY_COMPASSION<br/>Confirmed; verified isolation and revoked credentials"]
    R --> S & P & B & I & C
    S --> V
    I --> U
    P --> A
    B -.->|"operational bridge can deliver upon release"| A
    P & I & V --> X
```

The controlled-release conjunction uses the current isolation verification. Revoking credentials clears any earlier verification, so verify again if revoking after verification. For standard release, transport is delivered only if the bridge is operational, the relay is not isolated and the vendor route is enabled. Otherwise the package is queued locally. The route test is optional. Each warning-bearing action needs a separate confirmation; cancel clears the pending operation. [Prototype gates and effects](../../src/app/core/engine/story/continuation.ts#L29)

## MOTHER behavior map

### Voice, disclosure and the authored question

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

#### Representative authored changes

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

### Resumed prototype voice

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

## Bottlenecks and discoverability

Each finding describes a runtime gate, route interaction or missing connection in the audited source.

| ID | Finding | Why it happens |
| --- | --- | --- |
| B01 | Public browsing can continue indefinitely. There is no automatic opening investigation. | Fresh state has no events and `inspectFile` writes observations without `addCaseEvent`. Listing and search do not perform reads. The player must reach a comparison route. [newGame and inspectFile](../../src/app/core/engine/game.ts#L35) · [Comparison handler](../../src/app/core/engine/scenario/scenario.ts#L157) |
| B02 | An explicit comparison can jump over the act of finding and opening its sources. A dated-history question can also become a finding. | `COMPARE SERVICES` retrieves the filing and controller snapshot, writes the original-source pair and immediately compares them. Contextual readiness can use the saved `register` even before a snapshot flag exists. With `register` and `authorization` observed, the probe `What happened in September 2001?` added `closure-compared`. [Router](../../src/app/core/engine/conversation/source-comparisons.ts#L24) · [Readiness](../../src/app/core/investigation/observations.ts#L68) · [Reducer](../../src/app/core/engine/scenario/scenario.ts#L162) |
| B03 | The report has two different thresholds and only one route requires a preview. | `REPORT DISCREPANCY` checks `closure-compared` and immediately writes queue and acceptance. The plain `Tell someone about this` path checks both comparisons and requires separate `SEND REPORT`. Bare `YES` did not submit the preview in the probe. [Direct referral](../../src/app/core/engine/scenario/scenario.ts#L236) · [Plain preview and send](../../src/app/core/engine/conversation/human-language.ts#L110) · [Plain gate](../../src/app/core/investigation/language-memory.ts#L14) |
| B04 | An accepted report may stay unread indefinitely, even if the player checks it repeatedly. | `CHECK REPORT` reads flags. A routed clinical request after both intake and trace writes both `human-read` and `clinical-approved` synchronously. The next-action hint places both commands on the same line, although they do different things. [Receipt and clinical branches](../../src/app/core/engine/scenario/scenario.ts#L250) · [Hint](../../src/app/core/engine/scenario/scenario-hints.ts#L18) |
| B05 | The staffed review and dependency release hinge on request phrasing. Patients and engineering details are behind the review they explain. | Exact `REQUEST CLINICAL REVIEW` and `REVIEW ADAPTIVE REFERENCE` reach the reducer. Ordinary requests can be taken by earlier disclosure-gated answers. Even both individual clinic receipts do not open `NE-107`. The combined route can generate both receipts and release D without reading any C extracts. The guided severance probe's `Why cant you back it up?` fell through despite `REVIEW FALLBACKS` working. [Dispatch](../../src/app/core/engine/game.ts#L268) · [Plain recognition and disclosure](../../src/app/core/engine/conversation/human-language.ts#L61) · [Dependency reducer](../../src/app/core/engine/scenario/scenario.ts#L280) |
| B06 | The final investigation has a mandatory order and practically needs named review actions. | Welfare requires dependency, controls require welfare, translation requires controls, staff signoffs require translation, the packet requires all signoffs and both clinics, and both ending previews need the packet. The journal offers early comparisons but no clinical review or final controls. Later hints expose technical phrases such as `RUN BLIND CONTROLS`, `REQUEST INDEPENDENT REVIEW` and `SUBMIT SEPARATION WITNESS`. [Ledger](../../src/app/core/state/scenario-state.ts#L97) · [Journal allowlist](../../src/app/features/journal/journal.ts#L20) · [Later hints](../../src/app/core/engine/scenario/scenario-hints.ts#L22) |
| B07 | Some apparently informational questions advance the case. Other close paraphrases only display a bounded explanation. | The direct family can treat `Why not call a doctor?` as clinical review, `Let me see the actual data` as controls, `Who signed this?` as full signoff, and `What do other people lose?` as packet review. The guided continuation replay wrote these events on those questions. The model-only adapter preserves the original ledger, and the earliest matching route can consume a paraphrase. [Family rules](../../src/app/core/engine/scenario/scenario-routing.ts#L34) · [Explicit exceptions](../../src/app/core/engine/conversation/mother-conversation.ts#L42) · [Packet write](../../src/app/core/engine/scenario/scenario-review.ts#L44) · [Semantic adapter](../../src/app/core/engine/conversation/fresh-conversation.ts#L105) |
| B08 | Three individual signoffs are insufficient and `NE-113` cannot fill the gap by being read. | Full `signatures` family alone writes `onsite-staff-acknowledged`. The three individual commands add only their own events. In the probe, the first risk review stayed pending, `Who signed this?` added on-site staff, and the next risk question verified the packet. [Signature writes](../../src/app/core/engine/scenario/scenario-review.ts#L9) · [NE-113 gate](../../src/app/core/state/scenario-state.ts#L175) |
| B09 | Backup identifiers, exact locations and personal culpability have bounded follow-ups. | Recovery retains `backup-identifiers`, exposes the partial number and label and can help establish an unacknowledged routing fact. It does not lead to the prototype's bridge check in a fresh session. The 006 registry does not locate hardware, and public roles do not establish who knowingly signed a false report or received an alert. Some identifiers are only searchable after the underlying source is found. [Backup response](../../src/app/core/engine/conversation/responsive-investigation.ts#L85) · [Service location](../../src/app/core/engine/conversation/service-facts.ts#L19) · [Legacy-only records](../../src/app/core/content/record-registry.ts#L161) |
| B10 | Most retained reads and social discoveries have no independent story effect. | `fileObservation` gives files outside the five mapped sources empty fact arrays. Protected records, ordinary company context and demo images can be inspected without advancing. Personnel/location memory appears in the journal. No read of Anna's preference, the clinical roster or the final packet is required by the ending gate. Only two ledger thresholds change MOTHER's voice stage. [Fact mapping](../../src/app/core/investigation/observations.ts#L13) · [People and places](../../src/app/core/investigation/investigation-journal.ts#L35) · [Voice](../../src/app/core/engine/conversation/mother-conversation.ts#L40) |
| B11 | Refusing or leaving MOTHER's question unanswered, doubting the translation and skipping the alternate comparison all allow the same endings. | Question state is separate from the ledger. Skepticism returns dialogue. `translation-reviewed` depends on `controls-observed`, and `REPEAT CONTROLS` records an optional variant. No separate evaluation of the player's reasoning is stored. [Optional question](../../src/app/core/engine/scenario/scenario-decisions.ts#L91) · [Skepticism](../../src/app/core/engine/scenario/scenario-answers.ts#L8) · [Ledger](../../src/app/core/state/scenario-state.ts#L101) |
| B12 | The final step has a deliberate literal-input bottleneck. Waiting is reversible and does not branch to a third fresh outcome. | Only raw trimmed `CONFIRM OPERATION` passes, with case ignored. A question mark fails. Bare agreement keeps the preview pending. `DEFER DECISION` clears the preview without committing, and a new preview can clear deferral without a resume command. There is no timed outcome, cure, separate waiting ending or reassessment progression. [Decision handler](../../src/app/core/engine/scenario/scenario-decisions.ts#L29) |
| B13 | Prototype text points at alternate read routes that do not currently apply their advertised knowledge. | `STORY_FILES` contains `reveals` and `nextHint` suggests the audit/disposition or stimulation trace. `inspectFile` does not apply `reveals`. `audit-service`, confirmed `connect-diagnostics` and `compare-records` supply the operative flags in the clean prototype fixture. A resumed save may already have them. [Record metadata](../../src/app/core/content/story-records.ts#L16) · [Read implementation](../../src/app/core/engine/game.ts#L53) · [Grants](../../src/app/core/engine/story/continuation.ts#L134) |
| B14 | User-facing historical and current service views can answer different questions late in the case. | `caseOperating` projects actual scenario flags after each turn. `services.reply` adds a retained-02:14 header once the clock advances. The early-looking `serviceFact` answers also cite a fixed observation. Clinical case questions after completion use the outcome report. Reading a running snapshot after severance does not reverse the outcome. [Projection](../../src/app/core/state/scenario-state.ts#L143) · [Service reply](../../src/app/core/engine/services/services.ts#L6) · [Historical case routing](../../src/app/core/engine/scenario/scenario.ts#L67) |

### Guided reachability and natural investigation

- `SCENARIO_PATHS` uses normal player inputs and no state injection. Its severance sequence supplies named review commands in order. Continuation demonstrates specific tested conversational formulations for calling a doctor, viewing actual data, asking who signed and asking what others lose. These phrases exercise a supported route under the fixture context. The fixtures contain no search problem for the player to solve once a reviewer presents the next command. [Fresh fixtures](../../src/app/core/engine/scenario/scenario-playthroughs.ts#L2)
- The recorded investigation fixture has 124 steps, including 108 typed turns and 16 UI source reads. Replaying its original sequence on the audited tree with deterministic fallback and reload after every step reached `closure-compared` and `notifications-traced`, with no referral or outcome. The historical player did not submit a report. The authored full paths demonstrate reachability; that recorded sequence demonstrates early discovery and stops before the intake transition. [Recorded fixture](../../tests/investigation08-session.json) · [Historical replay method](../../scripts/conversation/replay-human-language09.mjs)
- The existing Implementation 09 report describes historical model-on/off evaluations, including imperfect independent paraphrase coverage. Those runs are separate from this audit's in-memory engine checks. No new unguided playtest or browser/model-on run was performed for this audit. [Existing evaluation report](../IMPLEMENTATION_09_HUMAN_LANGUAGE_REPORT.md)

## Decision code map

Paths are repository-relative. Line numbers refer to the audited working tree. The registry links each transition to its call site and, where useful, its additional guard.

### Player input, recognition and commit

| Source and symbol | What it does and what an edit affects |
| --- | --- |
| [src/app/features/welcome/welcome.ts:12](../../src/app/features/welcome/welcome.ts#L12) `Welcome.chapters` and `login` at 49 | Authored introductory screens and entry signal. This is client presentation. |
| [src/app/core/state/session.ts:48](../../src/app/core/state/session.ts#L48) `Session.start`, `submit` at 56, `openFile` at 95 | Starts the connection, supplies state context to interpretation, dispatches engine turns, saves and presents their results. File UI calls the read path directly. |
| [src/app/core/engine/game.ts:35](../../src/app/core/engine/game.ts#L35) `newGame` / `newLegacyGame` | Fresh state uses schema 6 and an empty scenario ledger. Legacy initializer supplies the prior story state. |
| [src/app/core/engine/game.ts:268](../../src/app/core/engine/game.ts#L268) `runInput`, `finishInput` at 399 | Determines route precedence. `humanLanguage` → `sourceComparison` → `serviceFact` → `responsiveInvestigation` have first refusal. Then parsed commands/operations constrain remaining handlers. Corporate and service routes, retained restart, MOTHER, fresh ordinary topics and raw scenario rules precede remaining fallback. Finish updates memory, invalidates stale offers, projects operating state and appends history. An earlier handler can consume wording before a later regex runs. |
| [src/app/core/engine/commands.ts:8](../../src/app/core/engine/commands.ts#L8) `parseCommand` / `resolvePath` | Recognizes terminal grammar and normalizes virtual paths. A syntax or alias edit affects what reaches a command versus conversation. |
| [src/app/core/interpretation/deterministic.ts:46](../../src/app/core/interpretation/deterministic.ts#L46), [basic/fallback.ts:17](../../src/app/core/interpretation/basic/fallback.ts#L17) `directInterpretation` / `classify` | Recognizes intent and entities with deterministic rules, repairs and fallbacks. Wording coverage changes here. Authority remains downstream. |
| [src/app/core/interpretation/providers.ts:9](../../src/app/core/interpretation/providers.ts#L9) `validateInterpretation` / `interpretSafely` at 74 and [semantic/semantic.ts:34](../../src/app/core/interpretation/semantic/semantic.ts#L34) `selectMeaning` | Validates optional provider outputs and ranks authored meanings with thresholds, context and clarification. Changing matching changes which authored reply can be selected. |
| [src/app/core/interpretation/plain-language/recognition.ts:7](../../src/app/core/interpretation/plain-language/recognition.ts#L7) `recognizePlain` and [author-pack.ts](../../src/app/core/interpretation/plain-language/author-pack.ts) `PLAIN_FAMILIES` | Exact examples, contextual rules and bounded predicted matches select `ne12_*` families. `sources` and `offer` are consumed by the callback code. The editorial `context` text does not itself execute a rule. |
| [src/app/core/interpretation/conversation/mother-routing.ts:32](../../src/app/core/interpretation/conversation/mother-routing.ts#L32) `motherLiteral`, `canonicalMotherIntent` at 26 | Routes authored examples and legacy aliases into MOTHER topics. `MOTHER_TOPICS` in [mother-corpus.ts:4](../../src/app/core/interpretation/conversation/mother-corpus.ts#L4) owns replies, gates and humor flags. |
| [src/app/core/engine/conversation/fresh-conversation.ts:14](../../src/app/core/engine/conversation/fresh-conversation.ts#L14) `freshConversation` / `semanticCaseAnswer` at 106 | Supplies earlier authored fresh replies, clarifications and a retained restart answer. Semantic case answers are allowlisted and retain the original scenario even if their internal lookup uses a scenario handler. |
| [src/app/core/engine/scenario/scenario-routing.ts:4](../../src/app/core/engine/scenario/scenario-routing.ts#L4) `nonActionDiscussion` / `scenarioFamily` at 14 | Classifies raw words into action families and recognizes hypothetical/negated/discussion forms. `explicitCaseRequest` at [mother-conversation.ts:42](../../src/app/core/engine/conversation/mother-conversation.ts#L42) also affects whether MOTHER and service answers yield. Check the full dispatch before treating a regex as a player-facing route. |

### Evidence and access

| Source and symbol | What it does and what an edit affects |
| --- | --- |
| [src/app/core/engine/game.ts:53](../../src/app/core/engine/game.ts#L53) `inspectFile`, `recover` at 75, `search` at 84 | Checks access, opens a file, retains observations and legacy evidence flags. Recovery opens `fragment` and records backup actions. Search displays permitted matches without reading them. |
| [src/app/core/content/record-registry.ts:10](../../src/app/core/content/record-registry.ts#L10) `FILES`, `FILE_ALIASES` at 167 and `fileByName` at 179 | Owns common opening records and combines the corporate, bitmap, legacy and scenario registries. Names and aliases govern typed lookup. |
| [src/app/core/engine/story/continuation.ts:8](../../src/app/core/engine/story/continuation.ts#L8) `canRead` and [src/app/core/state/scenario-state.ts:166](../../src/app/core/state/scenario-state.ts#L166) `scenarioCanRead` | Enforces mode separation and delegates C/D/E/F/G and outcome access. An edit affects file lists, reading, references and revalidated memory. |
| [src/app/core/investigation/observations.ts:13](../../src/app/core/investigation/observations.ts#L13) `fileFacts`, `fileObservation` at 22, `serviceObservation` at 34, `observeSource` at 52 | Converts reads into dated facts, deduplicates by source ID, and sets historical/live flags. `comparisonReady` and `routingReady` at 68/71 drive contextual opportunities, while explicit comparison may retrieve evidence itself. |
| [src/app/core/content/service-records.ts](../../src/app/core/content/service-records.ts), [src/app/core/engine/services/services.ts:11](../../src/app/core/engine/services/services.ts#L11), [src/app/core/engine/conversation/service-facts.ts:8](../../src/app/core/engine/conversation/service-facts.ts#L8) | Service registry, fixed observation and allowed events. `serviceRegistry`, `serviceDetails`, `serviceLog`, `serviceCommand` and `answerService` display and retain permitted data. `serviceFact` handles distinct location, purpose, execution, fault, ownership and notification questions. |
| [src/app/core/engine/conversation/source-comparisons.ts:8](../../src/app/core/engine/conversation/source-comparisons.ts#L8), [src/app/core/investigation/comparison-offers.ts:5](../../src/app/core/investigation/comparison-offers.ts#L5) | `sourceComparison` maps valid offers, explicit requests and some discrepancies to actual comparisons. `availableComparison`/`validOffer` check readiness and exclude the final and active MOTHER-question contexts. |
| [src/app/core/engine/conversation/responsive-investigation.ts:13](../../src/app/core/engine/conversation/responsive-investigation.ts#L13) `responsiveInvestigation` | Supplies factual callbacks, clarifications, hints and evidence views. Selected affirmative requests delegate to comparison, trace or referral. |
| [src/app/core/engine/conversation/human-language.ts:34](../../src/app/core/engine/conversation/human-language.ts#L34) `humanLanguage`, local `answer` at 72, `original` at 94, `compare` at 103, `preview` at 110 | Plain copy, source acquisition, pronoun/follow-up context, report preview and submission. `answer` can retain permitted sources. `compare` and submission call the same scenario reducer as technical requests. |
| [src/app/core/investigation/language-memory.ts:14](../../src/app/core/investigation/language-memory.ts#L14) `reportPermitted`, `sourcePermitted` at 15, `restoreLanguage` at 18 | Plain preview requires two findings and no final pending/outcome. Checks what memory can cite and what survives reload. Changing it affects the plain route without changing the direct report gate. |
| [src/app/core/investigation/investigation-journal.ts:54](../../src/app/core/investigation/investigation-journal.ts#L54), [src/app/features/journal/journal.ts:19](../../src/app/features/journal/journal.ts#L19) | `journalSections`, `journalSummary`, `hintObjective` and `investigationHint` display evidence and increasingly direct help. `Journal.inspect` sends bounded source/comparison requests. A passive panel view does not perform them. |

### Fresh story writes and authored content

| Transition or subsystem | Exact write or read point and what it controls |
| --- | --- |
| Closure and notifications | [scenario.ts:157](../../src/app/core/engine/scenario/scenario.ts#L157) and [202](../../src/app/core/engine/scenario/scenario.ts#L202), `scenarioInteraction`. Fetches sources, writes provenance, adds events and records hypotheses. |
| Intake and status | [scenario.ts:236](../../src/app/core/engine/scenario/scenario.ts#L236) and [250](../../src/app/core/engine/scenario/scenario.ts#L250), `scenarioInteraction`. Intake writes queued then accepted. Status displays the current ledger. |
| Human and clinical disclosure | [scenario.ts:258](../../src/app/core/engine/scenario/scenario.ts#L258), `scenarioInteraction`. Requires intake and trace, writes human read then clinical approval. C-file scope opens with approval. |
| Clinics and dependency | [scenario.ts:280](../../src/app/core/engine/scenario/scenario.ts#L280), `scenarioInteraction`. Individual contact writes one receipt. Dependency/fallback writes both before dependency. |
| Welfare, controls and review | [scenario.ts:310](../../src/app/core/engine/scenario/scenario.ts#L310), [326](../../src/app/core/engine/scenario/scenario.ts#L326), [347](../../src/app/core/engine/scenario/scenario.ts#L347), `scenarioInteraction`. Distinct event writes and first-time presentation. |
| Signatures and packet | [scenario-review.ts:7](../../src/app/core/engine/scenario/scenario-review.ts#L7) `handleScenarioReview`. Individual/full signatures at 9–22. Risk family at 44–66 reads forecasts and attempts packet verification. |
| Ledger invariants and clock | [scenario-state.ts:73](../../src/app/core/state/scenario-state.ts#L73) `caseEventAllowed`, `addCaseEvent` at 120, `caseMilestone` at 124, `caseOperating` at 143. Changing a gate here changes runtime writes and ordered save replay. The clock and operating flags are derived projections. |
| Optional MOTHER exchange, defer and resume | [scenario-decisions.ts:69](../../src/app/core/engine/scenario/scenario-decisions.ts#L69), `handleScenarioDecision`. Deferral clears preview. Question statuses and allowed answer forms are handled at 91–118. |
| Ending preview, confirmation and cancellation | [scenario-decisions.ts:10](../../src/app/core/engine/scenario/scenario-decisions.ts#L10), `handleScenarioDecision`. Cancel at 10, confirmation at 29, preview at 60. `scenarioEnding` renders at [scenario-endings.ts:5](../../src/app/core/engine/scenario/scenario-endings.ts#L5). |
| Read-only and historical answers | [scenario-answers.ts:6](../../src/app/core/engine/scenario/scenario-answers.ts#L6) `answerScenarioQuestion`, [scenario.ts:67](../../src/app/core/engine/scenario/scenario.ts#L67) `scenarioInteraction` and [scenario-hints.ts:3](../../src/app/core/engine/scenario/scenario-hints.ts#L3) `scenarioHint`. Control identity, skepticism, authorized facts, closure after an ending and the surfaced next command. |
| Authored case material | [scenario-records.ts:3](../../src/app/core/content/scenario-records.ts#L3) `SCENARIO_FILES`, `SCENE_MESSAGES` at 181, `SCENARIO_RECEIPTS` at 227. These control wording, source metadata and literal reports. Event writes live in handlers. `message` at [scenario-text.ts:3](../../src/app/core/engine/scenario/scenario-text.ts#L3) selects message group and index. |
| MOTHER's authored voice | [mother-conversation.ts:23](../../src/app/core/engine/conversation/mother-conversation.ts#L23) `disclosureAllowed`, `motherStage` at 40, `selectText` at 58, `motherConversation` at 87, `rememberFactual` at 201, `restoreConversation` at 228. Edits here change disclosure and response presentation, including humor and source memory. |
| Save and resume | [src/app/core/persistence/saves.ts:40](../../src/app/core/persistence/saves.ts#L40) `decodeSave`, `decodeLegacySave` at 90, `loadSave` at 216. Loading prefers `nerve-ending.save.v6`, then v5, v4, v3 and the original key. `decodeScenario` at [scenario-state.ts:181](../../src/app/core/state/scenario-state.ts#L181) validates provenance, replays events in order and derives the outcome from final events. Context is restored against current permission. |

Scenario source links in the table resolve under `src/app/core/engine/scenario/` or `src/app/core/state/`; the transition registry spells out every full path.

### Prototype rules

- `openingInteraction` at [src/app/core/engine/opening/investigation.ts:39](../../src/app/core/engine/opening/investigation.ts#L39) checks evidence and answers against `OPENING_ENCOUNTERS` at line 5. `evidence` at 28 maps actual read/answer evidence to the two checks. Completion at 105 grants audit access.
- `OPERATION_DEFINITIONS` at [src/app/core/engine/story/continuation.ts:29](../../src/app/core/engine/story/continuation.ts#L29) defines operation availability and warnings. `parseOperation` at 55 recognizes requests. `executeOperation` at 97 rechecks authority on confirmation and applies the effects from line 121. `endingText` at 243 renders three prototype outcomes. `actOf` at 253 is a derived stage label, and `nextHint` at 270 suggests actions.
- `KNOWLEDGE`, `PERMISSIONS`, `ENDINGS` and initial operating flags live in [src/app/core/state/story-state.ts:1](../../src/app/core/state/story-state.ts#L1). [src/app/core/content/story-records.ts:6](../../src/app/core/content/story-records.ts#L6) stores prototype files and prerequisites. Its `reveals` metadata is not applied by the current shared file-open function.
- `voiceOf` and `answerDialogue` at [src/app/core/engine/conversation/dialogue.ts:6](../../src/app/core/engine/conversation/dialogue.ts#L6) select knowledge-gated variants from `DIALOGUE` in [dialogue-catalog.ts](../../src/app/core/interpretation/conversation/dialogue-catalog.ts), with specialized responses in legacy `answer` at [game.ts:94](../../src/app/core/engine/game.ts#L94).

## Narrative transition registry

The registry includes 75 entries across fresh and prototype play. Use transition IDs when referring to a row.

```csv
"TRANSITION ID","NARRATIVE STAGE","CURRENT DISCOVERY OR TRIGGER","REQUIRED EVIDENCE AND STATE","ENGINE CONDITION","RESULTING EVENT OR STATE CHANGE","NEW RECORD RESPONSE OR OPPORTUNITY","MOTHER BEHAVIOR CHANGE","SOURCE CODE REFERENCE","NOTES FOR AUTHOR REVIEW","AUTHOR DECISION","PROPOSED CHANGE"
"V1-START","Fresh — public","NEW SESSION / login","New session","newGame initializes schema 6; Session.start marks hasStarted","initialScenario, hasStarted","R-02 welcome and public exploration","early","src/app/core/engine/game.ts:35 (newGame) | src/app/core/state/session.ts:48 (Session.start)","Resumed saves can enter at another stage.",,
"V1-READ","Fresh — public","OPEN / READ / permitted source callback","Readable file or service","canRead; observeSource ignores existing sourceId","observations; file reads also set viewedFileIds","Source content, context and journal","Source-specific answer only","src/app/core/engine/game.ts:53 (inspectFile) | src/app/core/investigation/observations.ts:52 (observeSource) | src/app/core/engine/conversation/human-language.ts:72 (humanLanguage.answer)","Protected reads do not add case events.",,
"V1-RECOVER","Fresh — public","RECOVER BACKUP / OPEN backup","Public recovery capability","recover opens fragment and records restoration actions","archive006Recovered; recover-006; restore-legacy-references","fragment; partial 0417 and BRIDGE-02","Identifier response can cite backup","src/app/core/engine/game.ts:75 (recover)","Shared with prototype. Fresh bridge is legacy-only.",,
"V1-OBS-CLOSURE","Fresh — public","Retrieve authorization","Public file","closure-006 in source facts","historicClosureObserved","Closure fact for contextual comparison","None","src/app/core/investigation/observations.ts:13 (fileFacts) | src/app/core/investigation/observations.ts:52 (observeSource)","Office notice alone does not supply this fact.",,
"V1-OBS-SAVED","Fresh — public","Open register","Public file","running-006 and destination-214; scope public-record","Saved facts retained","Contextual comparison readiness if closure also observed","None","src/app/core/investigation/observations.ts:13 (fileFacts) | src/app/core/investigation/observations.ts:68 (comparisonReady)","Leaves liveService006Observed false if no service snapshot.",,
"V1-OBS-LIVE","Fresh — public","STATUS / INFO 006 or factual retrieval","Public service","service-snapshot plus running-006","liveService006Observed","Retained 02:14 snapshot","None","src/app/core/investigation/observations.ts:34 (serviceObservation) | src/app/core/investigation/observations.ts:52 (observeSource)","Fixed historical observation.",,
"V1-OBS-ROUTING","Fresh — public","Read call, maintenance, LOG 003 or LOG 006","Public sources","destination-214 + retired-desk + unacknowledged for readiness","Observations retained","Contextual routing offer after closure finding","None","src/app/core/investigation/observations.ts:13 (fileFacts) | src/app/core/investigation/observations.ts:71 (routingReady)","fragment can contribute unacknowledged.",,
"V1-SOURCE-OFFER","Fresh — public","Authored source question / accept or ask for original","Permitted sources or public person; eligible offer","Family disclosure plus sourcePermitted","language.pendingSource; acceptance reads original, profile or delegates","Source details or compare/report opportunity","Context only","src/app/core/engine/conversation/human-language.ts:72 (humanLanguage.answer) | src/app/core/engine/conversation/human-language.ts:127 (humanLanguage)","First permitted original opens. Branch depends on stored family.",,
"V1-COMPARE-OFFER","Fresh — public","Journal/hint/context sets pendingReadOnlyOffer","Ready closure or routing facts","availableComparison excludes outcome, final preview and active offered/awaiting question","closure-comparison or notification-comparison","YES or compare them can execute read-only review","None","src/app/core/investigation/comparison-offers.ts:5 (availableComparison) | src/app/core/engine/conversation/human-language.ts:190 (humanLanguage)","Explicit requests can use another route.",,
"V1-OFFER-DECLINE","Fresh — public","NO / NOT NOW with valid comparison offer","pendingReadOnlyOffer","Decline matcher and validOffer","Offer cleared","Journal sources remain","Acknowledgement","src/app/core/engine/conversation/source-comparisons.ts:15 (sourceComparison)","No comparison event.",,
"V1-CLOSURE","Fresh — public","COMPARE SERVICES or routed contextual comparison","Explicit route retrieves authorization and INFO:006","Both flags and exactly two originalSources for event","closure-compared; hypotheses.closure","M01 or plain finding; trace and direct report","investigation","src/app/core/engine/scenario/scenario.ts:157 (scenarioInteraction) | src/app/core/state/scenario-state.ts:80 (caseEventAllowed)","Prior file opens optional on explicit route.",,
"V1-NOTIFICATIONS","Fresh — public","TRACE NOTIFICATIONS or routed contextual comparison","closure-compared","Handler retrieves LOG:003, LOG:006, call, maintenance","notifications-traced; hypotheses.routing","M02 or plain trace; enables clinical convergence","Routing explanation","src/app/core/engine/scenario/scenario.ts:202 (scenarioInteraction) | src/app/core/state/scenario-state.ts:84 (caseEventAllowed)","Explicit route does not require prior routing observations.",,
"V1-REPORT-PREVIEW","Fresh — referral","Plain request such as Tell someone about this","closure-compared and notifications-traced; no final preview/outcome","reportPermitted","language.reportPreviewReady=true","Packet preview and SEND REPORT prompt","None","src/app/core/engine/conversation/human-language.ts:110 (humanLanguage.preview) | src/app/core/investigation/language-memory.ts:14 (reportPermitted)","SEND REPORT without valid preview returns here.",,
"V1-REPORT-DECLINE","Fresh — referral","Refuse report/send, or NO THANKS","Plain decline and no pending comparison offer","Matches decline expression","reportPreviewReady and pendingSource cleared","Nothing sent","Acknowledgement","src/app/core/engine/conversation/human-language.ts:124 (humanLanguage)","Separate from final CANCEL.",,
"V1-AUDIT-QUEUE","Fresh — referral","REPORT DISCREPANCY or valid SEND REPORT","Direct: closure-compared. Plain: valid preview and both findings.","Case handler checks closure-compared","audit-queued","Internal first event in same turn","None","src/app/core/engine/scenario/scenario.ts:236 (scenarioInteraction) | src/app/core/engine/conversation/human-language.ts:119 (humanLanguage) | src/app/core/state/scenario-state.ts:86 (caseEventAllowed)","No separate queued wait state exposed by normal submission.",,
"V1-AUDIT-ACCEPT","Fresh — referral","Same submit turn after queue","audit-queued","Ledger allows acceptance","audit-accepted","M03 or plain intake receipt; clock 03:12","None","src/app/core/engine/scenario/scenario.ts:242 (scenarioInteraction) | src/app/core/state/scenario-state.ts:88 (caseEventAllowed)","Repeated direct referral keeps original intake.",,
"V1-RECEIPT","Fresh — referral","CHECK REPORT","No event required for read","Receipt reads three flags","No event","Intake, human read and clinical approval status","None","src/app/core/engine/scenario/scenario.ts:250 (scenarioInteraction)","Status query does not advance time or authenticate a reviewer.",,
"V1-HUMAN-READ","Fresh — referral","REQUEST CLINICAL REVIEW / routed doctor request","audit-accepted AND notifications-traced","Both requireEvent checks","human-read","Authenticated Dr Helen Marsh correspondence","New clinician voice","src/app/core/engine/scenario/scenario.ts:258 (scenarioInteraction) | src/app/core/state/scenario-state.ts:90 (caseEventAllowed)","Same turn as approval.",,
"V1-CLINICAL","Fresh — referral","Same clinical request after human-read","human-read","Ledger allows clinical-approved","clinical-approved","M05; Anna patient identity; NE-101 and NE-103–106; clock 18:20","Clinical variants unlock; voice stage unchanged","src/app/core/engine/scenario/scenario.ts:265 (scenarioInteraction) | src/app/core/state/scenario-state.ts:92 (caseEventAllowed)","No full clinical chart or equipment control.",,
"V1-HARBOR","Fresh — clinical/dependency","CONTACT HARBOR or dependency/fallback review","clinical-approved","Clinical scope and ledger gate","harbor-acknowledged","Harbor Reach receipt; clock 07 Nov 11:40","None","src/app/core/engine/scenario/scenario.ts:284 (scenarioInteraction) | src/app/core/state/scenario-state.ts:94 (caseEventAllowed)","Combined review can write both receipts.",,
"V1-ELM","Fresh — clinical/dependency","CONTACT ELM or dependency/fallback review","clinical-approved","Clinical scope and ledger gate","elm-acknowledged","Elm Vale receipt; clock 07 Nov 11:40","None","src/app/core/engine/scenario/scenario.ts:284 (scenarioInteraction) | src/app/core/state/scenario-state.ts:95 (caseEventAllowed)","Contact order is flexible.",,
"V1-DEPENDENCY","Fresh — clinical/dependency","REVIEW ADAPTIVE REFERENCE / REVIEW FALLBACKS","Clinical approval; both receipts produced by same route if absent","Ledger requires both receipts","dependency-reviewed","M07; NE-107–110; welfare review; forecasts","External review variants unlock","src/app/core/engine/scenario/scenario.ts:292 (scenarioInteraction) | src/app/core/state/scenario-state.ts:97 (caseEventAllowed)","Separate acknowledgements do not themselves open D.",,
"V1-WELFARE","Fresh — welfare/intent","COMPARE SURVIVAL AND DISTRESS","dependency-reviewed","requireEvent and ledger gate","welfare-compared","M06; NE-111; controls; clock 22:10","core, MOTHER named","src/app/core/engine/scenario/scenario.ts:310 (scenarioInteraction) | src/app/core/state/scenario-state.ts:99 (caseEventAllowed)","Optional dialogue is offered on this same turn.",,
"V1-MOTHER-OFFER","Fresh — welfare/intent","First welfare review","motherQuestion=unoffered","One-time state check","motherQuestion=offered","M08 invitation","Personal question offered","src/app/core/engine/scenario/scenario.ts:320 (scenarioInteraction)","Case progression can continue without a reply.",,
"V1-MOTHER-ASK","Fresh — welfare/intent","YES / GO AHEAD / ASK etc.","motherQuestion offered or deferred; bare YES blocked if final choice pending","Bounded assent form","motherQuestion=awaiting-answer","M08 asks which observation describes successful care","Authored question","src/app/core/engine/scenario/scenario-decisions.ts:104 (handleScenarioDecision)","Separate from final confirmation.",,
"V1-MOTHER-ANSWER","Fresh — welfare/intent","I think…, both, neither or other supported nonquestion prefix","awaiting-answer","No scenario family and no question mark","motherQuestion=answered","Acknowledgement and hint","Authored acknowledgement","src/app/core/engine/scenario/scenario-decisions.ts:109 (handleScenarioDecision)","Stores status only.",,
"V1-MOTHER-DECLINE","Fresh — welfare/intent","NO / I REFUSE / supported equivalent","Question has been offered","Bounded refusal expression","motherQuestion=declined","Review continues","Authored acknowledgement","src/app/core/engine/scenario/scenario-decisions.ts:96 (handleScenarioDecision)","No clinical effect.",,
"V1-CONTROLS","Fresh — welfare/intent","RUN BLIND CONTROLS / VIEW RAW COMPARISON / REPEAT CONTROLS","welfare-compared","requireEvent and ledger gate","controls-observed","M09 protocol, raw variant when asked; interpretation available","Distinguishes signal from certainty","src/app/core/engine/scenario/scenario.ts:326 (scenarioInteraction) | src/app/core/state/scenario-state.ts:101 (caseEventAllowed)","MOTHER answer is irrelevant to this gate.",,
"V1-REPEAT","Fresh — welfare/intent","REPEAT CONTROLS / DO IT AGAIN","welfare-compared; controls-observed added first if absent","First alternate comparison only","controls-repeated","Stored alternate blinded contrast; uncertainty remains","None","src/app/core/engine/scenario/scenario.ts:333 (scenarioInteraction) | src/app/core/state/scenario-state.ts:103 (caseEventAllowed)","Optional.",,
"V1-TRANSLATION","Fresh — welfare/intent","REQUEST INDEPENDENT REVIEW","controls-observed","requireEvent and ledger gate","translation-reviewed","M10; NE-102/112; clock 08 Nov 15:30; signoff routes","First-time reflective line","src/app/core/engine/scenario/scenario.ts:347 (scenarioInteraction) | src/app/core/state/scenario-state.ts:104 (caseEventAllowed)","Independent interpretation, no certainty or consent.",,
"V1-MARSH","Fresh — readiness","SIGN MARSH or applicable full signature family","clinical-approved and translation-reviewed","Matching family and ledger gate","marsh-signed","M11 updated; all four make NE-113 readable","None","src/app/core/engine/scenario/scenario-review.ts:14 (handleScenarioReview) | src/app/core/state/scenario-state.ts:106 (caseEventAllowed)","Attending review",,
"V1-NAVARRO","Fresh — readiness","SIGN NAVARRO or applicable full signature family","clinical-approved and translation-reviewed","Matching family and ledger gate","navarro-signed","M11 updated; all four make NE-113 readable","None","src/app/core/engine/scenario/scenario-review.ts:16 (handleScenarioReview) | src/app/core/state/scenario-state.ts:106 (caseEventAllowed)","Independent review",,
"V1-PATEL","Fresh — readiness","VERIFY PATEL or applicable full signature family","clinical-approved and translation-reviewed","Matching family and ledger gate","patel-verified","M11 updated; all four make NE-113 readable","None","src/app/core/engine/scenario/scenario-review.ts:18 (handleScenarioReview) | src/app/core/state/scenario-state.ts:106 (caseEventAllowed)","Physical interlock",,
"V1-STAFF","Fresh — readiness","SHOW SIGNATURES or applicable full signature family","clinical-approved and translation-reviewed","Matching family and ledger gate","onsite-staff-acknowledged","M11 updated; all four make NE-113 readable","None","src/app/core/engine/scenario/scenario-review.ts:20 (handleScenarioReview) | src/app/core/state/scenario-state.ts:106 (caseEventAllowed)","Full family adds all four readiness events",,
"V1-PACKET","Fresh — readiness","REVIEW RISKS or routed risk question","dependency-reviewed; translation-reviewed; all four readiness events; both clinics; originalSources length 2","Risk family attempts guarded addCaseEvent","packet-verified","NE-114; witness/continuation previews; clock 16:05","Final review variants unlock","src/app/core/engine/scenario/scenario-review.ts:44 (handleScenarioReview) | src/app/core/state/scenario-state.ts:111 (caseEventAllowed)","Before checks, returns forecasts and packet pending. Opening NE-113 is optional.",,
"V1-PREVIEW-CONT","Fresh — choice","MAINTAIN SUPPORT","packet-verified","Exact normalized family and no completed case","pendingChoice=continuation; deferred=false","M12 risk preview","Humor gravity while pending","src/app/core/engine/scenario/scenario-decisions.ts:60 (handleScenarioDecision)","May replace separation preview.",,
"V1-PREVIEW-SEV","Fresh — choice","SUBMIT SEPARATION WITNESS","packet-verified","Exact normalized family and no completed case","pendingChoice=severance; deferred=false","M13 witness warning and forecasts","Humor gravity while pending","src/app/core/engine/scenario/scenario-decisions.ts:60 (handleScenarioDecision)","May replace continuation preview.",,
"V1-CANCEL","Fresh — choice","CANCEL","Open case; pending choice optional","cancel family","pendingChoice cleared","Review remains available","Pending-choice gravity can clear","src/app/core/engine/scenario/scenario-decisions.ts:10 (handleScenarioDecision)","No outcome.",,
"V1-DEFER","Fresh — choice","DEFER DECISION / routed I want to wait","closure-compared","Exact family or matching alternatives request","deferred=true; pendingChoice cleared; open question becomes deferred","M14; support continues; record state preserved","Open question deferred","src/app/core/engine/scenario/scenario-decisions.ts:69 (handleScenarioDecision)","Other case work remains available.",,
"V1-RESUME","Fresh — choice","RESUME REVIEW / RESUME INVESTIGATION","Open case","Recognized resume route","deferred=false","Next review hint","Question status stays as saved","src/app/core/engine/scenario/scenario-decisions.ts:82 (handleScenarioDecision)","Choice preparation can clear deferral independently.",,
"V1-FINAL-DENIAL","Fresh — choice","YES / CONFIRM OPERATION? / confirm with no valid choice","Pending choice for bare agreement; raw confirmation checked again","Exact trimmed uppercase confirmation and valid readiness required","No ending; invalid readiness clears pendingChoice","Denial or confirmation reminder","None","src/app/core/engine/scenario/scenario-decisions.ts:29 (handleScenarioDecision) | src/app/core/engine/scenario/scenario-decisions.ts:92 (handleScenarioDecision)","No punctuation accepted on final confirmation.",,
"V1-WITNESS","Fresh — choice","CONFIRM OPERATION with severance pending","packet-verified, translation-reviewed and readiness still valid","Exact raw confirmation; ledger witness gate","witness-attested","Staff procedure follows in same turn","None","src/app/core/engine/scenario/scenario-decisions.ts:43 (handleScenarioDecision) | src/app/core/state/scenario-state.ts:113 (caseEventAllowed)","Attests to source integrity only.",,
"V1-SEVERANCE","Fresh — choice","Same confirmation after witness event","witness-attested","Ledger allows human procedure","human-procedure-executed; outcome=severance","NE-115; historical follow-up; support and 006 cease","Reflective closing line","src/app/core/engine/scenario/scenario-decisions.ts:45 (handleScenarioDecision) | src/app/core/state/scenario-state.ts:116 (caseEventAllowed)","Pending and deferral clear; open question becomes declined.",,
"V1-CONTINUATION","Fresh — choice","CONFIRM OPERATION with continuation pending","packet-verified, translation-reviewed and readiness still valid","Exact raw confirmation; ledger continuation gate excludes witness-attested","continuation-confirmed; outcome=continuation","NE-116; historical follow-up; support and 006 active","Operational closing line","src/app/core/engine/scenario/scenario-decisions.ts:48 (handleScenarioDecision) | src/app/core/state/scenario-state.ts:113 (caseEventAllowed)","Pending and deferral clear; open question becomes declined.",,
"V1-COMPLETED","Fresh — choice","Read outcome record or ask case question after finalization","Matching outcome for ending file","Outcome file gate and completed-case guards","No further case events","Historical follow-up plus earned/public records","Outcome-specific responses","src/app/core/engine/scenario/scenario.ts:67 (scenarioInteraction) | src/app/core/state/scenario-state.ts:166 (scenarioCanRead)","Other outcome requires a new session.",,
"LEG-RESUME","Prototype — opening","Load retained eligible schema 3–5 save","Valid older payload","decodeLegacySave; old advanced flags can mark opening complete","Prototype state or migrated progress","Retained prototype commands and dialogue","Legacy voice","src/app/core/persistence/saves.ts:90 (decodeLegacySave)","Schema 1–2 use fresh base. Fresh sessions use schema 6.",,
"LEG-PROMPT","Prototype — opening","Ask about the discrepancy","Opening incomplete","Opening trigger regex","investigation.status=active","closure-discrepancy or handover-provenance prompt","ADMINISTRATIVE","src/app/core/engine/opening/investigation.ts:62 (openingInteraction)","Navigation and most unrelated questions stay usable.",,
"LEG-DEFER","Prototype — opening","DEFER or RESUME INVESTIGATION","Opening started","Bounded input","investigation.status deferred or active","Saved verification can continue","ADMINISTRATIVE","src/app/core/engine/opening/investigation.ts:53 (openingInteraction)","EXPLAIN repeats evidence guidance while active.",,
"LEG-CLOSURE","Prototype — opening","Answer that operational release is missing","Active closure; service-state-source, administrative-closure, handover-requirement","releaseMissing and no positive release claim","investigation.stage=provenance","Second prompt","ADMINISTRATIVE","src/app/core/engine/opening/investigation.ts:76 (openingInteraction)","Wrong or missing-evidence attempts are recorded.",,
"LEG-PARTIAL","Prototype — opening","Identify controller origin or release boundary","Active provenance; fragment and bridge observed","Valid single claim without false origin or release","originEstablished or releaseBoundaryEstablished","Follow-up asks for missing half","ADMINISTRATIVE","src/app/core/engine/opening/investigation.ts:97 (openingInteraction)","Either order or one combined answer.",,
"LEG-PROVENANCE","Prototype — opening","Both valid claims established","Active provenance; backup and bridge observations","Both flags after answer","complete; handoverVerified; clinicalHoldKnown; archiveAuditAccess","Audit mirror and Site 6 investigation","ADMINISTRATIVE","src/app/core/engine/opening/investigation.ts:105 (openingInteraction)","No treatment authority.",,
"LEG-BRIDGE-STATUS","Prototype — operations","CHECK BRIDGE STATUS","archive006Recovered","OPERATION_DEFINITIONS.bridge-status; executeOperation validates availability","viewedFileIds includes bridge","Historical bridge origin; provenance source","None specific","src/app/core/engine/story/continuation.ts:122 (executeOperation) | src/app/core/engine/story/continuation.ts:30 (OPERATION_DEFINITIONS)","Event operation:bridge-status is recorded on execution.",,
"LEG-VERIFY-HANDOVER","Prototype — operations","VERIFY HANDOVER","opening complete","OPERATION_DEFINITIONS.verify-handover; executeOperation validates availability","operation:verify-handover","Existing audit delegation recalled","None specific","src/app/core/engine/story/continuation.ts:126 (executeOperation) | src/app/core/engine/story/continuation.ts:31 (OPERATION_DEFINITIONS)","Event operation:verify-handover is recorded on execution.",,
"LEG-EXAMINE-HOLD","Prototype — operations","EXAMINE HOLD","archiveAuditAccess","OPERATION_DEFINITIONS.examine-hold; executeOperation validates availability","clinicalHoldKnown","Hold owner CLINICAL/06","None specific","src/app/core/engine/story/continuation.ts:130 (executeOperation) | src/app/core/engine/story/continuation.ts:32 (OPERATION_DEFINITIONS)","Event operation:examine-hold is recorded on execution.",,
"LEG-AUDIT-SERVICE","Prototype — operations","REQUEST SERVICE AUDIT","archiveAuditAccess","OPERATION_DEFINITIONS.audit-service; executeOperation validates availability","site6Known; clinicalHoldKnown","Audit/disposition/inventory leads; clinical index eligible","None specific","src/app/core/engine/story/continuation.ts:134 (executeOperation) | src/app/core/engine/story/continuation.ts:33 (OPERATION_DEFINITIONS)","Event operation:audit-service is recorded on execution.",,
"LEG-SEARCH-CLINICAL-INDEX","Prototype — operations","SEARCH CLINICAL INDEX","site6Known and archiveAuditAccess","OPERATION_DEFINITIONS.search-clinical-index; executeOperation validates availability","annaIdentified; clinicalRecordAccess","AV-06 identity and protected clinical records","None specific","src/app/core/engine/story/continuation.ts:139 (executeOperation) | src/app/core/engine/story/continuation.ts:34 (OPERATION_DEFINITIONS)","Event operation:search-clinical-index is recorded on execution.",,
"LEG-AUDIT-CONTROLLER","Prototype — operations","AUDIT CONTROLLER","clinicalRecordAccess","OPERATION_DEFINITIONS.audit-controller; executeOperation validates availability","motherIdentified; clinicalReadOnlyDiagnostics","Controller/counters and diagnostics connection","CLINICAL baseline and intent variants","src/app/core/engine/story/continuation.ts:144 (executeOperation) | src/app/core/engine/story/continuation.ts:35 (OPERATION_DEFINITIONS)","Event operation:audit-controller is recorded on execution.",,
"LEG-CONNECT-DIAGNOSTICS","Prototype — operations","CONNECT DIAGNOSTICS + confirm","clinicalReadOnlyDiagnostics","OPERATION_DEFINITIONS.connect-diagnostics; executeOperation validates availability","diagnosticConnected; annaAliveKnown; bridgeMode=diagnostic if archive and not isolated","Current support and read-only findings","None specific","src/app/core/engine/story/continuation.ts:149 (executeOperation) | src/app/core/engine/story/continuation.ts:36 (OPERATION_DEFINITIONS)","Event operation:connect-diagnostics is recorded on execution.",,
"LEG-COMPARE-RECORDS","Prototype — operations","COMPARE CLINICAL RECORDS","clinicalRecordAccess","OPERATION_DEFINITIONS.compare-records; executeOperation validates availability","incidentKnown; distressEvidenceKnown; feedbackLoopKnown","Distress/classification conflict and route prerequisite","CONFLICTED when higher priority permits","src/app/core/engine/story/continuation.ts:157 (executeOperation) | src/app/core/engine/story/continuation.ts:37 (OPERATION_DEFINITIONS)","Event operation:compare-records is recorded on execution.",,
"LEG-REVIEW-ROUTES","Prototype — operations","REVIEW COMMUNICATION ROUTES","feedbackLoopKnown and annaAliveKnown","OPERATION_DEFINITIONS.review-routes; executeOperation validates availability","recoveryHandoffKnown; bridgeOperationsAccess","Recovery, vendor and intervention procedures","MOTHER/CONTROLLER prefix","src/app/core/engine/story/continuation.ts:162 (executeOperation) | src/app/core/engine/story/continuation.ts:38 (OPERATION_DEFINITIONS)","Event operation:review-routes is recorded on execution.",,
"LEG-INSPECT-QUEUE","Prototype — operations","INSPECT QUEUE","bridgeOperationsAccess","OPERATION_DEFINITIONS.inspect-queue; executeOperation validates availability","operation:inspect-queue","Current transport status; no transport effect","None specific","src/app/core/engine/story/continuation.ts:167 (executeOperation) | src/app/core/engine/story/continuation.ts:39 (OPERATION_DEFINITIONS)","Event operation:inspect-queue is recorded on execution.",,
"LEG-REVIEW-SAFETY","Prototype — operations","REVIEW SAFETY","bridgeOperationsAccess","OPERATION_DEFINITIONS.review-safety; executeOperation validates availability","externalRiskKnown; externalCompatibilityKnown","Risk knowledge and revocation prerequisite","None specific","src/app/core/engine/story/continuation.ts:171 (executeOperation) | src/app/core/engine/story/continuation.ts:40 (OPERATION_DEFINITIONS)","Event operation:review-safety is recorded on execution.",,
"LEG-REVIEW-RELEASE","Prototype — operations","REVIEW RELEASE","bridgeOperationsAccess","OPERATION_DEFINITIONS.review-release; executeOperation validates availability","releaseConsequencesKnown","Release warning and preparation prerequisite","None specific","src/app/core/engine/story/continuation.ts:176 (executeOperation) | src/app/core/engine/story/continuation.ts:41 (OPERATION_DEFINITIONS)","Event operation:review-release is recorded on execution.",,
"LEG-RESTORE-BRIDGE","Prototype — operations","RESTORE BRIDGE + confirm","bridgeOperationsAccess; credentials valid; relay not isolated","OPERATION_DEFINITIONS.restore-bridge; executeOperation validates availability","bridgeMode=operational; isolationVerified=false","Can stage package or deliver later","None specific","src/app/core/engine/story/continuation.ts:181 (executeOperation) | src/app/core/engine/story/continuation.ts:42 (OPERATION_DEFINITIONS)","Event operation:restore-bridge is recorded on execution.",,
"LEG-TEST-ROUTE","Prototype — operations","TEST RECOVERY ROUTE + confirm","bridgeOperationsAccess; bridge operational","OPERATION_DEFINITIONS.test-route; executeOperation validates availability","outboundPackageQueued=true","Acknowledged destination and local package","None specific","src/app/core/engine/story/continuation.ts:186 (executeOperation) | src/app/core/engine/story/continuation.ts:43 (OPERATION_DEFINITIONS)","Event operation:test-route is recorded on execution.",,
"LEG-ISOLATE-BRIDGE","Prototype — operations","ISOLATE BRIDGE + confirm","bridgeOperationsAccess","OPERATION_DEFINITIONS.isolate-bridge; executeOperation validates availability","siteRelayIsolated=true; bridgeMode=isolated; isolationVerified=false","Outbound held; verification becomes available","None specific","src/app/core/engine/story/continuation.ts:190 (executeOperation) | src/app/core/engine/story/continuation.ts:44 (OPERATION_DEFINITIONS)","Event operation:isolate-bridge is recorded on execution.",,
"LEG-RESTORE-ISOLATION","Prototype — operations","RESTORE ISOLATION + confirm","bridgeOperationsAccess; relay isolated; credentials valid","OPERATION_DEFINITIONS.restore-isolation; executeOperation validates availability","siteRelayIsolated=false; bridgeMode=operational; isolationVerified=false","Vendor delivery possible again","None specific","src/app/core/engine/story/continuation.ts:196 (executeOperation) | src/app/core/engine/story/continuation.ts:45 (OPERATION_DEFINITIONS)","Event operation:restore-isolation is recorded on execution.",,
"LEG-REVOKE-VENDOR","Prototype — operations","REVOKE VENDOR + confirm","externalRiskKnown and (vendorRouteAdministration or bridgeOperationsAccess + viewed revocation)","OPERATION_DEFINITIONS.revoke-vendor; executeOperation validates availability","Credentials revoked; vendor route disabled; isolationVerified=false; vendorRouteAdministration","Known route invalidated and clinic support interrupted","None specific","src/app/core/engine/story/continuation.ts:202 (executeOperation) | src/app/core/engine/story/continuation.ts:46 (OPERATION_DEFINITIONS)","Event operation:revoke-vendor is recorded on execution.",,
"LEG-VERIFY-ISOLATION","Prototype — operations","VERIFY ISOLATION","bridgeOperationsAccess and siteRelayIsolated","OPERATION_DEFINITIONS.verify-isolation; executeOperation validates availability","isolationVerified=true","Checks known relay and credential condition","None specific","src/app/core/engine/story/continuation.ts:209 (executeOperation) | src/app/core/engine/story/continuation.ts:47 (OPERATION_DEFINITIONS)","Event operation:verify-isolation is recorded on execution.",,
"LEG-PREPARE-RELEASE","Prototype — operations","PREPARE RELEASE","annaAliveKnown; releaseConsequencesKnown; bridgeOperationsAccess","OPERATION_DEFINITIONS.prepare-release; executeOperation validates availability","clinicalReleaseAuthorization; releaseProcedureStarted","Release preview eligible","PRESERVATION-CRITICAL","src/app/core/engine/story/continuation.ts:213 (executeOperation) | src/app/core/engine/story/continuation.ts:48 (OPERATION_DEFINITIONS)","Event operation:prepare-release is recorded on execution.",,
"LEG-RELEASE-PATIENT","Prototype — operations","RELEASE PATIENT + confirm","Release authority/preparation; active support; credentials not revoked","OPERATION_DEFINITIONS.release-patient; executeOperation validates availability","MERCY_PROPAGATION; support ends; transmitted iff operational bridge, non-isolated relay and enabled route; otherwise queued","Outcome text and transport status","Completed outcome responses","src/app/core/engine/story/continuation.ts:219 (executeOperation) | src/app/core/engine/story/continuation.ts:49 (OPERATION_DEFINITIONS)","Event operation:release-patient is recorded on execution.",,
"LEG-CONTAIN-SITE","Prototype — operations","CONTAIN SITE + confirm","bridgeOperationsAccess and annaAliveKnown","OPERATION_DEFINITIONS.contain-site; executeOperation validates availability","CONTAINMENT_CONTINUATION; isolated and verified relay; support stays active","Outcome text","Completed outcome responses","src/app/core/engine/story/continuation.ts:226 (executeOperation) | src/app/core/engine/story/continuation.ts:50 (OPERATION_DEFINITIONS)","Event operation:contain-site is recorded on execution.",,
"LEG-CONTROLLED-RELEASE","Prototype — operations","CONTROLLED RELEASE + confirm","Release authority/preparation; external risk known; revoked credentials; isolated and verified","OPERATION_DEFINITIONS.controlled-release; executeOperation validates availability","SEVERANCE_COSTLY_COMPASSION; support ends; queue cleared","Outcome text","Completed outcome responses","src/app/core/engine/story/continuation.ts:233 (executeOperation) | src/app/core/engine/story/continuation.ts:51 (OPERATION_DEFINITIONS)","Event operation:controlled-release is recorded on execution.",,
"LEG-WARNING","Prototype — operations","Request warning-bearing operation","Eligible operation; open case","definition.warning and not confirmed","pendingOperation set","Warning and confirmation/cancel instructions","PRESERVATION-CRITICAL","src/app/core/engine/story/continuation.ts:103 (executeOperation)","Confirmation rechecks availability. Applies to diagnostics, route changes and final actions with warnings.",,
"LEG-CANCEL","Prototype — operations","CANCEL OPERATION","Legacy grammar","parseOperation resolves cancel","pendingOperation cleared","No intervention performed","Pending-operation priority can clear","src/app/core/engine/story/continuation.ts:99 (executeOperation)","Prototype confirmation also accepts CONFIRM and YES CONFIRM.",,
```

## Author review guide

Start with the [progression overview](#game-progression-overview). Follow the two branches after `closure-compared` until they meet at `clinical-approved`, then follow the shared route to the final choice. The [investigation paths](#investigation-and-evidence-paths) show where a source read, comparison, human request and final confirmation do different work.

Open [the transition registry](#narrative-transition-registry) and use **AUTHOR DECISION** and **PROPOSED CHANGE** for your notes. Keep the transition ID when you refer to an entry. The first decision points to examine are `V1-CLOSURE`, `V1-AUDIT-QUEUE`, `V1-CLINICAL` and `V1-WELFARE`. These mark the shift from reading sources to establishing findings, requesting human review and hearing MOTHER's core voice.

For any proposed change, identify the evidence the player can actually encounter, the action the player takes, the event or response you want it to produce, and which records or opportunities should follow. Use the [decision code map](#decision-code-map) to distinguish changes to wording and recognition from changes to authority, events, file access or save restoration. Use the [MOTHER map](#mother-behavior-map) when a change involves what she knows, what she says, or how the system represents Anna. Treat the [bottleneck audit](#bottlenecks-and-discoverability) as a list of current behaviors you can annotate.

When reviewing an ending change, include its preview, exact confirmation, cancel/defer behavior, restored pending state and outcome-only follow-up. Keep fresh and resumed prototype proposals separate if they concern different rules.

### Audit scope and verification

The audit documents the local working tree including modified and untracked runtime sources. Exact code references are a snapshot. In-memory engine probes ran both fresh ending fixtures with save/decode after each turn, all three retained prototype fixtures, and the recorded 124-step investigation with fallback and reload. Additional checks exercised explicit comparison without prior reads, referral before trace, the two-step report preview, clinic acknowledgements versus file access, incomplete signoffs, exact confirmation and deferral. Browser rendering, optional-model behavior and independent player discoverability were outside these checks.
