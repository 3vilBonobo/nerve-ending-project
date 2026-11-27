# Checkpoint 00 — actual assisted browser baseline

27 November 2026, Europe/Athens. URL supplied by owner: http://localhost:4200/. Session MR-26B1. Actual CUA browser interaction; source-informed/ASSISTED, not blind. Representative partial playthrough, not beginning-to-ending. Settings visibly showed IMPROVED QUESTIONS: OFF and LOCAL PLAYTEST QA OFF. A fresh welcome showed Ready to begin; no existing saved investigation was reset. The new test session remains in this browser's local save.

Initial failed attempt: http://127.0.0.1:42761/ returned net::ERR_CONNECTION_TIMED_OUT. Owner then supplied the working localhost URL. No network/security settings changed. The successful test tab was closed; the initial error tab is left to automatic temporary-tab cleanup because rebinding its generated data URL was denied by browser policy.

Started with Skip intro & log in. The connection sequence finished while an attempted skip targeted a stale node; one click failed with a shadow-root error, after which a fresh accessibility state showed the ready terminal. This was an automation timing error, not an application crash.

The opening terminal read: MERIDIAN SYSTEMS / REMOTE ACCESS CLIENT 2.04 / 06 NOV 2003 / Connection established. / Records and service interface ready. / Type HELP for instructions.

## Exact terminal inputs and rendered replies

### 1. What should I look at?

```text
I dont have a verified record that answers that. You can ask about the sources already available to this connection.
```

FAIL: ordinary initial guidance request falls back.

### 2. STATUS

```text
MERIDIAN SYSTEMS / REGISTERED SERVICES
06 NOV 2003
ID   SERVICE                 STATE
001  Contract Support        RUNNING
002  Equipment Register      RUNNING
003  Message Router          STANDBY
004  Billing                 STOPPED
005  Building Sensors        STOPPED
006  Continuity Monitor      RUNNING
007  Records Access          RUNNING
008  Archive Index           RUNNING
Type INFO <id> for service details.
```

PASS: public service discovery.

### 3. OPEN Closure list

```text
OPENED: Closure list
Saved: 2001-09-18 17:04
The closure and running observation differ. Would you like to compare them? Say “compare those records” or “yes”.
```

The actual document window displayed the 18 SEP 2001 filing by J. Kell, marking Billing, Building sensors and Continuity monitor closed, and an attached handover reference. PASS: source readable, dates and offer visible.

### 4. These two records disagree

```text
I dont have a verified record that answers that. You can ask about the sources already available to this connection.
```

FAIL: relevant discrepancy observation receives generic fallback despite the pending comparison offer.

### 5. No, not yet

```text
I dont have a verified record that answers that. You can ask about the sources already available to this connection.
```

FAIL: contextual refusal does not acknowledge deferral.

### 6. yes

```text
The closure list records what was filed. The later reading shows what was running. We have established that those accounts do not match; we have not established why.
Compared sources: the closure filing dated 18 September 2001; the controller observation from 6 November 2003 at 02:14.
/ADMIN/CLOSURE_LIST.TXT
```

PASS: literal acceptance produces a comparison. Journal visibly showed: “You compared the closure filing with the later service observation. Closure paperwork does not prove the equipment stopped. Case ledger / closure-compared / recorded”. The open question became whether the recorded notification destination could acknowledge an alert. The journal also explicitly said comparison does not submit a referral or authorize an operation.

## UI/accessibility and console checks

PASS: all six commands submitted using Enter. Escape revealed replies. The terminal field exposed the description Terminal command or question. Journal had an accessible heading and named Close investigation journal button; opening it moved focus to Close; Escape closed it and returned focus to journal-button. Settings opened, showed model off, and Escape closed it with focus on Display & Settings. Journal sections exposed expanded/collapsed states and source controls had accessible names.

Observed desktop viewport: 1632 × 1253; document scrollWidth 1632 (no page-level horizontal overflow at that size). No screenshot-based visual-quality audit, mobile simulation, physical-device test, full tab-order test or exhaustive contrast audit was performed. Reduced-motion behavior was not toggled.

Console error query after the terminal/journal flow returned []. This is no captured console errors in the tested scope, not exhaustive uncaught exception detection. Full browser endings, reload/resume and optional-model-on gameplay remain UNVERIFIED in this checkpoint. No human enjoyment claim.
