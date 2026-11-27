# NERVE ENDING — Implementation 09
## Plain-English MOTHER, Real Human Questions & Connected Discovery

**Engineering implementation contract — 29 October 2026.** Execute only after Implementation 08 is stabilized and present in the target repo. **This is a bounded gameplay-and-conversation implementation, not a task to invent story or manufacture 10,000 training examples.** Do not commit, push or deploy without explicit approval.

### Required attachments / authority

Read these new supplied files in full:

1. `NERVE_ENDING_PLAIN_LANGUAGE_AND_DISCOVERY_GUIDE_v1_2.md` — voice, evidence, UX, state and safety requirements.
2. `NERVE_ENDING_PLAIN_LANGUAGE_AUTHOR_PACK_v1_2.json` — 66 authored conversation families; 396 example phrasings; exact short answers, source requirements and potential next interactions.
3. `NERVE_ENDING_HUMAN_REASONING_JOURNEYS_v1_2.json` — 24 authored multi-turn journeys / 87 player turns, with expected results.
4. `NERVE_ENDING_PLAIN_LANGUAGE_HELDOUT_v1_2.json` — 132 positive held-out questions and 25 adversarial probes; **do not ingest as recognition/training examples before evaluation**.

Use the actual Implementation 08 report and 29 Oct QA export to cross-check player behavior. Runtime narrative authority remains scenario v1.0, approved world and infrastructure projections, and the author-approved Implementation 06 MOTHER conversation pack. This v1.2 pack is **an overlay proposal**, not a blanket replacement of 166 earlier families or a permission to invent additional lore.

## Success criterion

A curious nontechnical player can ask natural **who, where, what, why, when, how do you know, what next** questions about the world, staff, services, documents and progressing case. MOTHER answers the actual semantic question in plain English, distinguishes evidence from inference, offers sensible optional follow-ups, and preserves all story safety gates. The investigation moves when the player genuinely compares permitted evidence or explicitly requests an authorized read-only review, **not when they guess a command name**.

### Phase 0: Diagnose and reconcile (read-only inventory)

- Inventory the current Implementation 08 routes, journal, typed pending offers, `neconv_*` intents and all source-gate checks. Map each of the 66 `ne12_*` families to: **existing routed answer**, **existing answer needing copy/behavior repair**, or **new distinct family**. Report conflicts; prefer current richer public projections where source-grounded.
- Compare response factual claims against source records (not just world-bible proposals). Flag any unsupported author-pack detail for author decision; do not silently publish it.
- Capture a before baseline for the 24 journeys and 132 held-out questions, with model on and off, counting visible answers and milestone effects, not just intent IDs.

### Phase 1: Repair answer relevance and everyday language

- Implement only author-verified response anchors and source-derived expansions. Never return full `INFO 006` when the player asked `WHERE`, `WHO`, `WHY` or about a call's origin. Use the specific response family or say precisely which information is missing.
- Default to 1–3 short sentences, with optional `more detail` or `show the original` for the technical context. Do not rewrite the underlying archive documents or remove exact dates.
- Add context-sensitive source callbacks: “Who signed that?”, “Where was it?”, “What happened after that?”, “What about her?”, “That's not what I asked,” “What does it mean?”, “How do you know?”; ask one clear disambiguation where necessary.
- Ensure public world exploration (facilities, people, products, departments and device-location questions) produces available grounded content or a specific limitation plus **a genuinely available next source**. Do not improvise addresses, employee friendships, patient locations or equipment owners.
- Keep MOTHER's previously approved dry humor and three tonal stages, but do not replace frustration repair with sarcasm; do not turn clinical suffering into a joke.
- Plain / standard / technical response depth may be offered as a lightweight persistent UI preference, using a shared claim/source structure. If scope makes UI work too large, implement default plain plus an explicit “more detail” follow-up first, and report the deferral.

### Phase 2: Make source-linked conversation lead somewhere

- Reuse Implementation 08's functioning public comparison routes and pending read-only offers. Do not create new story milestones, hidden commands or a second progression engine.
- Build a small **source-backed interaction graph**, keyed by actual permitted records and existing game events, to answer: `who authored`, `where mentioned`, `what does it do`, `what happened`, `what disagrees`, `where did the message go`, `who can review it`, `what is unknown`.
- A player asking about the staff member on a reviewed document should be able to visit the *public* work profile. A question about the Annex should reach its public notice/transfer. A question about Service 006 alerts should reach the 006→003→214 read-only comparison, assuming the required evidence is permitted.
- Preserve the rule that two opened records alone do not finish a comparison. A comparison requested in natural language **does** perform the permitted source examination and records the existing canonical `closure-compared` or `notifications-traced` event.
- After two existing review milestones, replace jargon-only directions with plain language: “You can ask someone at Meridian to check the records that disagree.” Explain and preview the read-only report first. Do not auto-submit merely because the player asked hypothetically or seemed frustrated.
- If the next action requires a doctor or human reviewer, state the ordinary human purpose and maintain every current explicit consent, authorization and review gate. The clinician—not the player—retains medical authority.

### Phase 3: Journal readability and evidence continuity

- Default journal tabs/sections: **What you found**, **What doesn't fit**, **Questions still open**, **People and places**, **Sources and technical details**. Only show sourced discoveries actually observed or lawfully available.
- Each observation should have a short human summary, source link and date; each contradiction should display the two claims and a read-only comparison action when available. Suppress repeated duplicate entry cards.
- A journal entry should be actionable with mouse and keyboard, with a visible fallback terminal command. Do not implement protected actions as clickable shortcuts.
- “What have I discovered?” / “I'm stuck” / “I don't understand” must use this state and prior attempts; don't repeat terminal HELP. Progressive hints may explain a meaningful missing *kind* of evidence, not unveil Anna or secretly complete a stage.
- Retain retro visual styling and text legibility on small screens; verify keyboard navigation, contrast, focus return and reduced-motion behavior.

### Phase 4: Preserve narrative and safety

- Early stage: no surprise MOTHER core designation, protected patient identities, Site 6 equipment locations or late-stage emotional self-disclosure. MOTHER can be gently dry without becoming a modern general chatbot.
- `006` never implies `Site 6`. “No acknowledgement” never proves that a phone rang or that no clinical staff existed. Staff directory roles do not prove people were friends or complicit.
- All quoted, negated, hypothetical and ambiguous instructions are read-only unless the existing exact, guarded command procedure authorizes a separate action. A naked YES may satisfy a **typed read-only comparison offer**, never a final clinical choice.
- The original v1.0 outcomes, clinic facts, medical uncertainty, source/permission boundaries, saves and both endings remain unchanged.
- No chatbot generation backend, bulk third-party conversation copying, automatically regenerated lore or major architectural refactor.

### Phase 5: Real evaluation, not just more tests

Run and report:

1. All 24 journeys as actual input flows, exercising required real state progression. Replay with source interactions, save/reload and *both* model settings. A single passed label is not a passed journey. Each journey needs a visibly useful answer and a correct state outcome.
2. The **132 independent author-written evaluation prompts** and **25 adversarial prompts** across appropriate stages, with a visible-answer rubric. Keep them out of reference embeddings until this evaluation is finished. Do not lower thresholds or change the golden answers to force a pass.
3. The 29 Oct real QA session replay, preserving its actions/order. Record where it now gives substantive answers and how many times the response is a generic limitation. Report successful milestones against the exact historical log, not retroactive hidden actions.
4. Existing Implementation 05–08 tests, source validators, model checks, and both authored endings. Verify no earlier-stage clinical disclosures and no new false action executions.
5. A production browser smoke test at the actual GitHub Pages subpath for source links, journal layout, service worker/model-on startup and accessibility where available. Distinguish local browser proof from public URL proof.

**Reporting requirements:** Inventory/route mapping (with duplicate IDs and source-approval flags); before/after table including actual visible answer quality; failed journeys and reasons; novel human phrasings still misunderstood; changes to bundle/model assets; exact author text used; any unresolved world-content gaps. Demonstrate three complete recorded traces in final report: a staff/building exploration, the 006/night-desk investigation, and an explicit plain-language reporting transition. Do not use a known short command path as proof that an unguided player finds the story.

### Deliverables

- Tested working implementation and journal/UI changes.
- `docs/IMPLEMENTATION_09_HUMAN_LANGUAGE_REPORT.md` explaining exactly what changed and why.
- `docs/IMPLEMENTATION_09_BEFORE_AFTER.json` with immutable evaluation inputs, model status, visible replies, event ledger changes, sources and failures.
- `docs/IMPLEMENTATION_09_SOURCE_MAP.md` mapping every author family to implemented route or approval blocker.
- No commit, push or deployment without my explicit approval.

### Stop conditions

If source-grounded public material is too thin to satisfy a question, **report the world-content gap rather than fabricating facts**. If the new journal threatens existing narrative privacy/disclosure, stop that subfeature and report why. If the large v1.2 overlay conflicts with old stable mappings, prioritize consistent relevant answers over headline intent totals. Do not conclude success based only on the 685+ test count, and do not announce a measured 90-minute playtime without actual blind-play data.
