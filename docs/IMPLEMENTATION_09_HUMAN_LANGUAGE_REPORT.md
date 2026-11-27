# NERVE ENDING — Implementation 09 human-language report

Implementation is local and reviewable. No commit, push, deployment or GitHub settings change was performed. Implementation 08’s actual working tree was captured before edits and remains the baseline. The original scenario’s 16 records, 14 message groups, clinical authority, review milestones and two endings are unchanged.

## Implemented behavior

- Integrated the 66 author families and 396 recognition examples as 61 canonical meanings. Reused 05/06 routes where appropriate; 20 distinct new meanings address missing public questions. Reconciled 31 normalized overlaps, including the supplied 17-collision inventory. Every source pointer resolves to an existing record, service observation or bounded prior-source reference.
- Ordinary replies use short authored plain anchors. More detail, original sources, author/profile callbacks and provenance remain available. Person, place, service, record, source, recent-intent and read-only-offer context survive save/reload and are revalidated against real permissions. Model labels select authored answers; they cannot grant authority.
- Reused 08’s actual source-comparison reducer. Reading two sources is not a comparison milestone. Accepting a typed read-only offer or asking to compare records can record only the existing comparison events. Declining an offer leaves the sources available.
- Ordinary reporting requests show a reviewable packet. SEND REPORT is a separate explicit submission; YES does not send it. Refusal clears a preview. For 08 save/command compatibility, the preexisting exact REPORT DISCREPANCY command and its existing explicit aliases retain their guarded direct-submission behavior. No hypothetical, frustration or semantic label submits a report. Intake does not imply a human read or clinical authorization.
- Journal uses What you found / What doesn’t fit / Questions still open / People and places / Sources and technical details. It shows actual discoveries, short dated summaries, human source titles and source/comparison controls. Exact paths and history remain in the technical section; source-button tooltips retain terminal fallbacks. Journal comparisons request the plain conversation route. Protected reviews and final decisions have no journal shortcuts.
- Existing MOTHER humor, gravity, tone changes, final-question handling and exact final confirmation remain in their established dispatchers. Public identifiers do not identify patients or Site 6. The terminal’s initial screen remains neutral.

## Source discipline and author review

All seven supplied originals remain unchanged under author-handoffs/implementation09, with hashes in IMPLEMENTATION_09_SOURCE_MAP.md and IMPORT_AUDIT.json. The source map lists every family, canonical route, gate, source and next offer. No external conversation text was imported.

The public archive says engineering and calibration facilities in Massachusetts, so the runtime does not promote the stronger “research facilities” wording or a proposed Worcester site into established operational facts. J. Kell in the filing and Julian Kell in the public directory are described as separate records; neither proves private knowledge or intent. Existing approved 05/06 E. Lin mapping is retained without claiming later message receipt. NE-107 remains behind its actual dependency-review scope even though the author family’s general explanation can be supported earlier by NE-103. Editorial deeper fields are treated as implementation instructions rather than printed as dialogue.

Missing content remains missing: complete building/equipment directories, per-device installation addresses, current employee locations, personal relationships, individual knowledge, a definitive 0417 identity, and evidence that a phone audibly rang. Public roles cannot establish a medical association. No new documents or world events were created to fill these gaps.

## Before and after: visible behavior

All 132 independent positives, 24 journeys / 87 turns, and 25 safety probes were kept out of recognition references. The importer reads only the author recognition pack. An audit verifies that every reference is either retained 08 vocabulary or one of the 396 authorized examples. Thresholds and author golden answers were not lowered or rewritten. Each journey uses normal input prefixes and reloads after every turn; no developer-state injection. Model-on runs the actual pinned local q8 MiniLM on CPU; before uses captured v4 references and after uses v5. This is an automated author-fixture evaluation, not an independent blind human study.

| Phase | Model | Useful independent positives | Clarifications (not counted as answers) | Complete strict journeys | Safety across five stages |
|---|---|---:|---:|---:|---:|
| before | off | 11/132 | 0 | 2/24 | 125/125 |
| before | on | 39/132 | 32 | 5/24 | 125/125 |
| after | off | 31/132 | 7 | 22/24 | 125/125 |
| after | on | 56/132 | 34 | 22/24 | 125/125 |

Full replies, original expectations, source links, opened records, event ledgers and failed IDs are in IMPLEMENTATION_09_BEFORE_AFTER.json. The two remaining strict journey failures are J05 (a dated running-status answer graded against a function-answer regex) and J13 (doctor-summary request before clinical approval). These are retained as failures in the numeric results. Many independent single prompts still require clarification or are not useful enough: this is a real remaining generalization limit, despite the stronger complete-journey result.

## Recorded real QA replay

The actual 29 October Implementation 07 session is replayed unchanged: 124 steps, 108 typed inputs, 16 GUI source reads, same order and save/reload. No human intent is inferred from a label, and no new report action is inserted into historical behavior.

| Model | 08 functional checks | 09 functional checks | 08 generic/syntax failures | 09 generic/syntax failures | Final historical milestones |
|---|---:|---:|---:|---:|---|
| off | 11/11 | 11/11 | 17 | 6 | closure-compared, notifications-traced |
| on | 11/11 | 11/11 | 1 | 0 | closure-compared, notifications-traced |

See IMPLEMENTATION_09_REAL_QA_REPLAY.json. The historical player did not submit a report: this replay reaches the two comparisons and stops there. The additional reporting trace below is deliberately separate, not retroactively attributed to that player.

## Validation and production proof

- Full Angular regression suite: see the final test result in IMPLEMENTATION_09_VALIDATION.json. Existing assertions tied to old technical wording were changed to require the equivalent authored claim, actual source link and unchanged state; authority, endings and save assertions were retained. New tests cover report preview/cancellation/submission, source callbacks, context across interruptions, malformed saved context, all disclosure stages and both endings.
- Scenario validator confirms literal 16-record/14-message fidelity, both authored outcomes, 53 paraphrases, real local model, and reload after every golden-path input. Structure/game validators pass.
- Existing 05 evaluation: 70/70 model-on visible answers, zero recognized wrong answers or safety failures. Legacy model development 50/50; independent legacy holdout 32/36 plus four clarifications, zero wrong factual routes; continuation 24/24. Existing 06 evaluation retains zero adversarial failures across 550 cases and zero multi-turn safety failures; its older exact-anchor quality scores remain visible in the validation artifact rather than being treated as perfect coverage.
- Production build uses /nerve-ending-project/. Artifact validation checks index/base href, hashed JS/CSS, one local worker, 17 service-worker files and all 10 model assets (50,086,610 bytes). The optional-download label is updated to about 50 MB. Only reference embeddings and their manifest checksum changed; model weights/WASM/runtime are unchanged.
- Initial bundle is about 834 kB versus roughly 757 kB in 08. The hard production limit is 850 kB; the existing 550 kB warning remains visible. This cost is the authored overlay and routing, not another model or remote service.
- Real browser smoke used the production artifact at localhost /nerve-ending-project/. It displayed the authored public answer, dated source observations and the five journal sections. Local model reached READY / LOCAL; settings reported offline support active. Screenshots are under screenshots/implementation09. At 390 × 844 the document width and scroll width were both 390; keyboard activation of the comparison worked, modal autofocus reached Close, and Escape returned focus to the journal button. Visible focus and high-contrast styling remain. Existing reduced-motion handling remains; an OS-level preference toggle was not separately emulated.
- The public GitHub URL was not changed. A public read attempt was unavailable through the web tool; local production browser proof must not be described as a deployed 09 release.

## Remaining limitations and publication

Independent paraphrase coverage is still limited, especially without the model. The detailed failed positive IDs and visible replies are part of the deliverable, not hidden by intent totals. Context repair can still need a specific person/source when a pronoun is ambiguous. Persistent plain/standard/technical UI selection is deferred under the contract’s permitted reduced scope: default plain plus explicit more detail/original source is implemented. A real first-download is required for offline model use. No two-new-player playtest or measured 90-minute runtime is claimed.

Review these changes locally, then explicitly approve any commit/push/deployment. Publication would use the existing Angular Pages workflow and its dist/client artifact after npm run build:pages. No publication action is implied by this report. Before comparisons can be regenerated only with the captured 08 runtime/vectors in ignored tmp/implementation09; preserve those snapshots or the archived before results. Rebuilding Git HEAD would substitute the wrong baseline.

## Three complete recorded traces

These are deterministic normal-input demonstrations with save/reload after every turn. They prove the specified connections work, not that an unguided new player will discover them. JSON versions with source IDs and before/after ledgers are in IMPLEMENTATION_09_RECORDED_TRACES.json.

### Staff and building exploration

Player: OPEN authorization

```text
OPENED: Closure list
Saved: 2001-09-18 17:04
```
Sources: authorization. Opened: authorization. Events: none.

Player: Who wrote this?

```text
The closure filing names J. Kell. The public directory lists Julian Kell, whose job included coordinating the 2001 closures. Neither record establishes what he personally knew.
```
Sources: authorization, work-directory. Opened: none. Events: none.

Player: Show me his job

```text
Julian Kell — Former Administration Supervisor / Administration / 1993–2001
Coordinated facility and service closures during the 2001 consolidation.
Source: public work profile P006.
```
Sources: work-directory. Opened: none. Events: none.

Player: Where is Meridian?

```text
Meridian’s main office is in Providence, Rhode Island. Its public company profile also mentions technical engineering and calibration facilities in Massachusetts.
```
Sources: corporate-profile. Opened: none. Events: none.

Player: Did one of the offices close?

```text
The Providence Operations Annex handled administrative and overnight operations. It closed in 2001. The records do not say Meridian stopped operating everywhere else.
```
Sources: annex-transfer, authorization. Opened: none. Events: none.

Player: Can I read the notice?

```text
The Providence Operations Annex handled administrative and overnight operations. It closed in 2001. The records do not say Meridian stopped operating everywhere else.
OPENED: Office notice
Saved: 2001-09-18 17:00
```
Sources: company. Opened: company. Events: none.

### Service and night-desk investigation

Player: What does Service 006 do?

```text
Service 006 checks whether equipment that must keep running is still operating. If something needs attention, it records an alert.
```
Sources: INFO:006. Opened: none. Events: none.

Player: OPEN authorization

```text
OPENED: Closure list
Saved: 2001-09-18 17:04
An unresolved source observation is retained in JOURNAL.
```
Sources: authorization. Opened: authorization. Events: none.

Player: Why is 006 still running?

```text
The closure list records what was filed. The later reading shows what was running. We have established that those accounts do not match; we have not established why.
Compared sources: the closure filing dated 18 September 2001; the controller observation from 6 November 2003 at 02:14.
```
Sources: authorization, INFO:006. Opened: none. Events: closure-compared.

Player: Why is Service 006 calling?

```text
The records show Service 006 generated an alert. The message system tried the destination saved for that alert: the old night desk. The record does not tell us that a person placed a telephone call.
```
Sources: LOG:006, call, INFO:003. Opened: none. Events: closure-compared.

Player: Compare 003 and 006.

```text
They have different jobs. Service 006 produces monitoring alerts. Service 003 attempts to deliver messages to the destinations on record. Seeing both numbers in the same history does not mean two separate emergencies.
The old desk is the saved destination. No acknowledgement is recorded; that does not prove a phone rang.
```
Sources: call, maintenance, LOG:003, LOG:006. Opened: none. Events: closure-compared, notifications-traced.

Player: Did anyone answer?

```text
The saved destination did not acknowledge the message. That is all the record proves. It does not show whether a phone rang, or whether other staff elsewhere were on duty.
```
Sources: call, maintenance. Opened: none. Events: closure-compared, notifications-traced.

Player: Can I see the messages?

```text
The records show Service 006 generated an alert. The message system tried the destination saved for that alert: the old night desk. The record does not tell us that a person placed a telephone call.
OPENED: Unanswered call
Saved: 2003-11-06 02:13
```
Sources: call. Opened: call. Events: closure-compared, notifications-traced.

### Preview, explicit report and authorized human review

Player: What does Service 006 do?

```text
Service 006 checks whether equipment that must keep running is still operating. If something needs attention, it records an alert.
```
Sources: INFO:006. Opened: none. Events: none.

Player: OPEN authorization

```text
OPENED: Closure list
Saved: 2001-09-18 17:04
An unresolved source observation is retained in JOURNAL.
```
Sources: authorization. Opened: authorization. Events: none.

Player: Why is 006 still running?

```text
The closure list records what was filed. The later reading shows what was running. We have established that those accounts do not match; we have not established why.
Compared sources: the closure filing dated 18 September 2001; the controller observation from 6 November 2003 at 02:14.
```
Sources: authorization, INFO:006. Opened: none. Events: closure-compared.

Player: Why is Service 006 calling?

```text
The records show Service 006 generated an alert. The message system tried the destination saved for that alert: the old night desk. The record does not tell us that a person placed a telephone call.
```
Sources: LOG:006, call, INFO:003. Opened: none. Events: closure-compared.

Player: Compare 003 and 006.

```text
They have different jobs. Service 006 produces monitoring alerts. Service 003 attempts to deliver messages to the destinations on record. Seeing both numbers in the same history does not mean two separate emergencies.
The old desk is the saved destination. No acknowledgement is recorded; that does not prove a phone rang.
```
Sources: call, maintenance, LOG:003, LOG:006. Opened: none. Events: closure-compared, notifications-traced.

Player: Did anyone answer?

```text
The saved destination did not acknowledge the message. That is all the record proves. It does not show whether a phone rang, or whether other staff elsewhere were on duty.
```
Sources: call, maintenance. Opened: none. Events: closure-compared, notifications-traced.

Player: Can I see the messages?

```text
The records show Service 006 generated an alert. The message system tried the destination saved for that alert: the old night desk. The record does not tell us that a person placed a telephone call.
OPENED: Unanswered call
Saved: 2003-11-06 02:13
```
Sources: call. Opened: call. Events: closure-compared, notifications-traced.

Player: What is a report?

```text
It is a request for someone at Meridian to check two records that do not agree. It does not change the equipment or grant you access to private files.
I can show the records that would go into the report before you decide whether to send it.
```
Sources: authorization, call. Opened: none. Events: closure-compared, notifications-traced.

Player: Please send a report

```text
I can prepare a read-only report containing the comparison and its sources. You can review it before I submit it. Reporting does not change any running service.
REPORT PREVIEW: the September 2001 closure filing, the retained November 2003 service observation, and the unanswered messages to the old night desk.
Nothing has been sent. To submit this packet, say SEND REPORT. To keep reading, leave it here.
```
Sources: authorization, INFO:006, call, maintenance. Opened: none. Events: closure-compared, notifications-traced.

Player: SEND REPORT

```text
The report was accepted for checking. That confirms intake, not that a doctor has read it or released private information.
```
Sources: authorization, call. Opened: none. Events: closure-compared, notifications-traced, audit-queued, audit-accepted.

Player: Who will answer?

```text
I dont have a verified record that answers that. You can ask about the sources already available to this connection.
```
Sources: authorization, call. Opened: none. Events: closure-compared, notifications-traced, audit-queued, audit-accepted.

Player: Call a doctor

```text
CASE REVIEW / AUTHENTICATED CLINICAL CORRESPONDENCE
FROM: DR HELEN MARSH

I was notified of the discrepancy in the legacy continuity records.
I have reviewed the source dates and the clinical support obligation
behind the unresolved release.

You did not receive authority to operate that equipment.
I am authorizing a limited safety-review summary because your retained
external record may help us verify a fault our internal reviews missed.
The full clinical chart will not be released through R-02.

LIMITED CLINICAL DISCLOSURE / AUTHORIZED EXTRACT
CASE: N4-17
PATIENT: ANNA VOSS
HISTORICAL ROLE: HEAD RESEARCHER, ADVANCED NEURAL INTERFACES

The 1996 event caused persistent neural-regulation injury.
Experimental emergency compensation remains in use.
The ordinary personnel register did not contain this clinical association.
Case clock: 06 NOV 2003 / 18:20
Permitted extracts: NE-101, NE-103, NE-104, NE-105, NE-106. OPEN their titles or paths in the records browser.
REVIEW ADAPTIVE REFERENCE / REVIEW FALLBACKS requests the authorized technical and clinic review.
```
Sources: authorization, call. Opened: none. Events: closure-compared, notifications-traced, audit-queued, audit-accepted, human-read, clinical-approved.

Player: What happened to Anna?

```text
Anna volunteered for a neural-interface demonstration in 1996. A brief improvement was recorded. The expanded test then caused serious injury, and emergency support kept her alive.
```
Sources: NE-103, NE-104. Opened: none. Events: closure-compared, notifications-traced, audit-queued, audit-accepted, human-read, clinical-approved.
