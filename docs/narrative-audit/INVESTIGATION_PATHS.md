# Investigation paths

These diagrams describe fresh v1.0 unless labeled prototype. A successful source read may add an observation, a comparison may add a finding, and a request may submit work or change authority. In the tables, a source shown as a link is a lead. The engine can also retain a source when an authored answer retrieves it without opening the document window.

## 1. Public investigation and notification trace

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

## 2. Referral, first clinical access and dependency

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

## 3. Welfare, controlled observations and interpretation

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

## 4. Readiness, risk packet and the two endings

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

### Protected evidence index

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

## 5. Prototype saves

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
