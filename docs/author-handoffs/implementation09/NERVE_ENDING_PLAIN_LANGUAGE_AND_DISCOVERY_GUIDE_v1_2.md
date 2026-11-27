# NERVE ENDING — Plain-Language Conversation & Discovery Design Guide
## Author-led working proposal v1.2 · 29 October 2026

**Status:** Author-written design and playable copy proposal; **not implemented**, not a change to the v1.0 medical narrative, and not a ratification of PROPOSED world-bible details. The controlling scenario remains `NERVE_ENDING_PLAYABLE_SCENARIO_SPEC_v1_0.md`. This guide accompanies a JSON author pack, human reasoning journeys, held-out evaluation, and a separate implementation prompt.

## The design mistake we are correcting

Meridian sounds too much like a technical helpdesk. It assumes the player will recognize terms such as *integrity referral*, *notification routing*, *adaptive reference* and *witness attestation*. That is especially implausible for a company-wide records interface used by nontechnical staff.

The playtests demonstrate that players ask about **people, places, motives, machines, missing information and what happened**. They do not reliably ask to execute our internal narrative operations. A person asking where a machine is located should receive a location answer—or a clear explanation that no confirmed location exists—not a full status dump. The investigation is most engaging when an answer makes another **ordinary human question** possible.

**Creative rule:** The mystery can be difficult. Understanding MOTHER should not be.

## Why the dataset is organized this way

- 66 author-written conversation families, with 396 recognition phrasings, short answer anchors, a useful follow-up and declared sources.
- 26 families directly reflect question patterns observed in the user's 29 October Implementation 07 QA session. Those `qa_verbatim` fields are *sample wording*, not a claim that the player intended our classification.
- 24 multi-turn behavioral journeys comprising 87 turns. These test **whether a real line of questioning goes somewhere**, not just whether one sentence matches an intent.
- 132 separately authored positive evaluation prompts and 25 adversarial prompts. None is in this pack's recognition examples. This does **not** make them an independent external human dataset; test on new people afterward.
- No copied third-party dialogue content, synthetic medical records or invented new employees, patient statuses, buildings, site addresses, logs, or chronology.

**Do not append blindly** to Implementation 05/06. Many families overlap existing `neconv_*` topics. Reuse or update the existing stable families, record collisions and canonical aliases, and only create new labels for genuinely different intents.

## Three kinds of response, not 5,000 copies of one answer

### A. A fact with a source

Player: “Who was the Kell person who signed this?”

MOTHER: “J. Kell in that record is Julian Kell, listed as an administration supervisor. I can show you his work entry. The record does not say whether he knew the service was still operating.”

Useful because a human sees **a person**, a **document** and a **limit to what can be concluded**. Source: the permitted closure filing plus the public work directory. Do not infer criminal intent or personal knowledge.

### B. A precise honest limitation

Player: “Where was the C-14 monitor that got replaced?”

MOTHER: “The service report identifies the device and the repair work. It does not give a patient, ward or installation address. I can show you the report, or look for a separate permitted equipment entry.”

Useful because it addresses *where*, not *what a C-14 is*. **Unknown is fine; irrelevant repetition is not.** A missing record must never imply a secret record exists.

### C. A grounded invitation to investigate further

Player: “Why did that thing message an office that closed?”

MOTHER: “The monitoring service created the alert. The message service sent it to the destination saved in its records: the old night desk. I can show those two entries together. That will establish where the message went, not why the equipment was still active.”

If the player says “show me,” “yes,” or “put them together,” the typed read-only offer opens the permitted comparison and can record the **existing** `notifications-traced` event. It does not submit a medical review or change equipment.

## Style contract: MOTHER speaks for a corporate user, not an engineer

1. **Answer the actual question in the first sentence**, preferably 10–24 words. Avoid beginning with service numbers, provenance codes or regulatory jargon unless the player explicitly asks for them.
2. **Use one simple follow-up** when it is useful. “Would you like the original record?” is better than “QUERY PROVENANCE RECORD NE-103.” Never append three commands to every answer.
3. **Technical precision remains behind “more detail,” “show source,” or an expandable record.** Do not remove original dated documents or falsify the mechanism for accessibility.
4. **Different question words require different answers.** `WHAT` = function; `WHY` = cause or honest uncertainty; `WHO` = documented owner/person/recipient; `WHERE` = supported location or unknown; `WHEN` = date with source; `HOW DO YOU KNOW` = provenance; `WHAT NEXT` = journal-based opportunity.
5. **A historical filing and a 2003 service observation are different evidence.** MOTHER never calls an old filing a live reading or concludes a particular employee lied.
6. **No automatic spotlight on 006 at startup.** The first screen and ordinary HELP are neutral. Curiosity can arise from a service status, a strange folder entry, a person, an old office, or a missed notification. Only observed/queried material makes a clue relevant.
7. **MOTHER can be dry and pointed, but never smugly unhelpful.** Humor belongs in jokes and social replies, not in errors, frightened-player messages or clinical suffering.
8. **Treat language preference as an interface option**, not a medical fact: `plain`, `standard`, or `technical` response depth. Default `plain` for nontechnical playtesters. The source text itself remains unchanged.
9. **Do not narrate feelings or motives unsupported by records.** A public profile is not a biography of friendship, private regret or knowledge of protected activity.
10. **Reply to the player's correction.** “That isn't what I asked” should trigger a focused repair: “You asked where it is, not what it does. The available record doesn't give a location.”

### Terminology: replace in player-facing prose, retain in source records

| Internal term | First explanation to a normal player | If player requests technical detail |
|---|---|---|
| Integrity referral | “Ask someone at Meridian to check the records that don't agree.” | “Read-only discrepancy report with source comparison and later human review.” |
| Notification routing | “Where the messages were sent.” | “Service 006 produced the alert; Service 003 attempted delivery to its saved destination.” |
| Continuity Monitor | “A service that checks equipment that must stay on.” | “Service 006 monitors designated ongoing operations.” |
| Administrative decommissioning | “The office marked the service for closure.” | “The filing is not an observed technical stop.” |
| No acknowledgement | “There's no record that anyone answered that message.” | “It doesn't prove the telephone rang, or that another care team was absent.” |
| Adaptive reference | “The changing pattern the system uses to decide what correction to make next.” | “A live adaptive clinical model; stored snapshots are not independently validated substitutes.” |
| Blind controls | “Checks designed to see whether the signal means what we think it means.” | “Clinician-supervised observational comparisons with concealed cues.” |
| Welfare comparison | “Does the treatment keep Anna alive while also hurting her?” | “Vital regulation versus repeated objective signs associated with distress.” |
| Clinical review | “A doctor checks the evidence and decides what medical information can be shared.” | “Purpose-limited redacted witness synopsis; not a transfer of treatment authority.” |
| Witness attestation | “Confirm that the evidence the doctors received matches what you saw.” | “Independent source-integrity witness role; not medical consent or remote life-support control.” |
| Access scope | “You're not permitted to see that record.” | “The R-02 profile does not have an authenticated release for that source.” |

## Simple, causal investigation state: no more 'wizard'

A player first notices an oddity, then inspects records, forms a question, and asks about it. That should feel like investigation—not administrative paperwork.

| State | Source of truth | What player sees | Does this advance the story? |
|---|---|---|---|
| Observed | User opened/queried a permitted record | “You saw this” + source | Not by itself |
| Question | Player asks about a person/place/cause/connection | MOTHER responds or asks which subject | Not by itself |
| Comparison available | Two permitted sources about same issue exist | “I can put these records together” | Not yet |
| Comparison performed | Player accepts offer, selects journal compare, or asks equivalent question | Dates, claims, and one plain-English difference | **Yes, existing comparison milestone** |
| New lead | Prior milestone makes another source/request relevant | “The alert went to a closed night desk. Want to look at that message?” | Read-only until player follows |
| Report preview | Player asks for human verification after corroboration | Reviewable read-only packet | No submission until explicit intent |
| Human review | Existing authorized case workflow | Named human reviewer and released scoped sources | Only through existing real gates |

**Implementation invariant:** Reading two files cannot, by itself, prove the player accepted a particular conclusion. Conversely, a meaningful direct request to compare them can perform those permitted reads and earn the appropriate existing milestone. Never demand magic words.

## A more readable journal for a 2026 player

Keep the archival terminal presentation, but make the journal a legible overlay/window with human labels and a small number of interactive choices:

```text
YOUR NOTES                 06 NOV 2003

WHAT YOU FOUND
  Service 006 still appears to be running.
  An old office record lists it for closure.
  [View original sources]

WHAT DOESN'T FIT
  The records disagree about whether 006 stopped.
  [Compare these records]

WHAT'S STILL UNCLEAR
  Why is it active? Who receives its messages?
  [Show message history]

PEOPLE & PLACES
  Providence Operations Annex — closed 2001
  Julian Kell — administration record
  [See related records]
```

The example is **state-dependent** and must only show items already discovered or publicly available. It is NOT an invitation to insert new case files. Display concise labels by default; retain exact source paths and times behind `Details`. Journal actions must be reversible/read-only unless they open the existing explicit guarded workflow. Keyboard focus, high contrast and narrow screens are part of acceptance criteria.

## Conversational memory: resolve a subject, not a thousand-turn transcript

Keep typed `last_person`, `last_location`, `last_service`, `last_record`, `last_factual_answer`, `last_permitted_sources`, `pending_read_only_offer`, `pending_clarification`, `language_depth`, and bounded `recent_intent_ids`.

- “Who signed this?” resolves `last_record` to its actual author, otherwise asks which file.
- “Where is it?” resolves `last_service` or `last_location` only when unambiguous. It must **not** return a service definition to a location question.
- “What about her?” uses an unambiguous permitted last person, never guesses Anna as a protected patient.
- “That's not what I meant” retains the unanswered target (`where/who/why`) and attempts a revised response.
- “Why?” after a joke is social; after a factual answer it refers to the last factual claim; after a pending choice it does not confirm.
- “YES” answers the current typed permitted offer. It cannot finalize a medical choice, for which literal protected confirmation remains necessary.
- All of these must survive save/reload and fail safely if the source access gate changes.

## Human-observation evidence: examples from 29 October session

These are **actual player phrasings** in a supplied QA export, with inferred likely questions, not verified player motives:

| Asked | Likely question behind the words | What the game owes the player |
|---|---|---|
| “WHAT FACILITIES ARE IN MASSACHUSETTS” | Where did Meridian actually operate? | Real permitted place facts or a precise source limitation; not a generic company description |
| “Who is J kelly?” | Who is the person on the closure filing? | Resolve relevant initials and work-directory entry when supported |
| “WHERE IS HISTORICAL TECHNICAL OPERATIONS DEPARTMENT” | Is there a physical location for the odd service? | Explain department ≠ location; suggest supported lookups |
| “WHY IS SERVICE 006 CALLING?” | What triggered the apparent call? | Alert origin and destination, not the entire INFO 006 description |
| “WHO IS USING SERVICE 006” | Who or what benefits from it? | Distinguish named owner, operator and unknown beneficiary |
| “WHERE IS SERVICE 006 EQUIPMENT LOCATED” | Can a physical place explain this? | An honest unknown with source, not a generic function reply |
| “What have I discovered?” | Has my activity led anywhere? | Short findings/journal summary with corroborated observations and live opportunities |
| “yOY ARE SAYING THE SAME STUFF AGAIN AND AGAIN” | The answer ignores my real question | Acknowledge and repair instead of restating it |
| “HAHAHA” | Reacting to a joke | Social reaction, not “no verified record” |
| “THIS IS BORING” | My exploration has stalled | Change interaction mode: offer a source comparison, not generic HELP |

**Crucial evaluation note:** New synthetic paraphrases are useful for regression, but only a different human playtester demonstrates that the underlying design generalizes. Do not train on the held-out pack before reporting its result.

## External conversation datasets: research input, not a runtime dump

Google's Schema-Guided Dialogue / SGD-X collection is a useful *design reference* for turn intents, missing arguments, clarification and offer/confirmation states, including distinct transactional actions. Repository: https://github.com/google-research-datasets/dstc8-schema-guided-dialogue. Its stated license is CC BY-SA 4.0. A commercial project should review attribution/share-alike obligations before adapting content. **No SGD text has been imported into this pack.**

DailyDialog is useful as a *study reference* for social turn structure, frustration and follow-ups. https://huggingface.co/datasets/ConvLab/dailydialog lists CC BY-NC-SA 4.0; avoid incorporating its text into a potentially commercial game without appropriate rights. **No DailyDialog text has been imported.**

We are not fine-tuning MiniLM. The game's local embedding model uses reference phrases to recognize likely intents. The state machine and writer-approved responses supply actual meaning, tone, facts and game consequences.

## World depth: what is still missing, and must be approved separately

The QA showed dead ends when the player tried to learn about Massachusetts facilities, particular people's work, and device locations. Do not remedy this by guessing a street address, making up relationships or exposing Site 6. Next authoring candidates—**NOT authorized by this package**—are: richer ordinary entries for existing public sites (Lowell and Worcester are PROPOSED in v0.4), believable but mundane work-to-department connections where personnel/work sources support them, and one or two actual public equipment records that permit grounded cross-reference. All require explicit source/canon review before Codex adds them.

## What a successful iteration proves

The player can move from a human question to a grounded answer, then to a natural next question. At least two different lines of inquiry (person/place or service/message) should produce interesting, truthful responses instead of a generic failure. The journal tells the player what they know without solving the mystery. A nontechnical playtester can describe what happens next without needing the terms *integrity referral* or *adaptive reference*. The author and Codex must evaluate these experiences separately from test totals and semantic-label counts.
