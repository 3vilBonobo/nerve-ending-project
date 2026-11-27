# NERVE ENDING — implemented progression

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

## Resumed prototype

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

[Detailed investigation paths](INVESTIGATION_PATHS.md) · [MOTHER behavior](MOTHER_BEHAVIOR_MAP.md) · [Transition registry](NARRATIVE_TRANSITIONS.csv) · [Decision code](DECISION_CODE_MAP.md) · [Structural audit](BOTTLENECK_AUDIT.md) · [Author review guide](AUTHOR_REVIEW_GUIDE.md)
