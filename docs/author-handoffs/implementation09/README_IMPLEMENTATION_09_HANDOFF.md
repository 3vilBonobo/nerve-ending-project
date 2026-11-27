# NERVE ENDING — Author Pack v1.2 / Implementation 09 Handoff

Prepared 29 October 2026. **Original author-written material**, not copied external corpora, not implemented yet.

## Start here

The implementation target is **not** “make the old engine answer 10,000 more questions.” It is “answer ordinary human questions correctly and let evidence-driven questioning lead to meaningful changes in the existing game.” This is a targeted follow-up to the reported Implementation 08 repairs, not a replacement for them.

| File | What it contains |
| --- | --- |
| `NERVE_ENDING_PLAIN_LANGUAGE_AND_DISCOVERY_GUIDE_v1_2.md` | Language rules, human QA findings, state/UX contract, journal concept, canon boundaries, external conversation research links |
| `NERVE_ENDING_PLAIN_LANGUAGE_AUTHOR_PACK_v1_2.json` | **66** authored families, **396** player phrasings, **66** plain answers and **66** deeper/conditional explanations, explicit source requirements and optional actions |
| `NERVE_ENDING_HUMAN_REASONING_JOURNEYS_v1_2.json` | **24** authored multi-turn journeys / **87** player turns, including normal exploration, 006 inquiry, journal, privacy and final-state checks |
| `NERVE_ENDING_PLAIN_LANGUAGE_HELDOUT_v1_2.json` | **132** separately authored positive test questions and **25** safety probes; don't add to recognition references before evaluation |
| `NERVE_ENDING_V12_IMPORT_COLLISIONS.json` | **17** normalized utterances shared with existing v1.1 topics; reconcile rather than duplicate new semantic labels |
| `CODEX_IMPLEMENTATION_09_PLAIN_LANGUAGE_AND_HUMAN_DISCOVERY.md` | Explicit Codex implementation contract, stages, acceptance criteria and report requirements |

The author pack deliberately includes 26 families linked to actual player wording from the **29 October Implementation 07 QA export**. These `qa_verbatim` fields are samples of observed speech. The attached multi-turn journeys are **authored designs**, not a false representation of entire original session transcripts.

## Editorial/source discipline

- Scenario v1.0 remains the controlling story. The 2001/2003 service records, medical review, one central MOTHER, three external patients, Anna’s limited possible signal, and both endings remain intact.
- Infrastructure v0.5 and world v0.4 contain PROPOSED as well as established material; do not silently convert a proposed Massachusetts site or restricted location into established playable facts.
- Public personnel records cannot establish that anyone knew about Anna’s medical condition. A guessed name or document does not release protected records.
- A source-linked answer is not permission to create a new document. When a question calls for a fact absent from available approved sources, give a precise limitation; flag world-content ideas for author review.
- All technical archives remain readable in original form; player-facing summaries should use everyday language.
- MiniLM embeddings select intents. They do not generate MOTHER's dialogue or train themselves on new examples.

## Suggested user-to-Codex instruction

> Implement Implementation 09 using the six attached files, with scenario v1.0 and the approved MOTHER v1.1 material as controlling references. First reconcile the v1.2 families against the actual Implementation 08 runtime and report content/source conflicts. Implement source-backed plain-English conversation, context repair and a readable journal, then run the separate held-out and real-QA evaluations. Do not invent canon, bulk-import third-party dialogues, change clinical authority or endings, or push code. Evaluate visible player progress rather than raw intent counts.

## User playtest acceptance test

Hand the GitHub Pages build to two new players who are not programmers and do not know the story. Ask them to explore naturally, then stop at the first moment when a reasonable question no longer seems to lead anywhere. Save the QA exports and ask what they thought the machine meant; the transcript alone does not reveal the player’s mental model. A successful build enables substantive onward curiosity, not only more recognised phrases.
