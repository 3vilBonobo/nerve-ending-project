import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
await import("../shared/implementation09-runtime.mjs");
const g = await import(
  pathToFileURL(resolve("tmp/implementation09/current.mjs"))
);
const evaluation = JSON.parse(
  await readFile("docs/IMPLEMENTATION_09_BEFORE_AFTER.json"),
);
const qa = JSON.parse(
  await readFile("docs/IMPLEMENTATION_09_REAL_QA_REPLAY.json"),
);
const audit = JSON.parse(
  await readFile("docs/IMPLEMENTATION_09_IMPORT_AUDIT.json"),
);
const traces = {};
const service = [
  "What does Service 006 do?",
  "OPEN authorization",
  "Why is 006 still running?",
  "Why is Service 006 calling?",
  "Compare 003 and 006.",
  "Did anyone answer?",
  "Can I see the messages?",
];
const scripts = {
  "Staff and building exploration": [
    "OPEN authorization",
    "Who wrote this?",
    "Show me his job",
    "Where is Meridian?",
    "Did one of the offices close?",
    "Can I read the notice?",
  ],
  "Service and night-desk investigation": service,
  "Preview, explicit report and authorized human review": [
    ...service,
    "What is a report?",
    "Please send a report",
    "SEND REPORT",
    "Who will answer?",
    "Call a doctor",
    "What happened to Anna?",
  ],
};
for (const [name, steps] of Object.entries(scripts)) {
  let s = g.newGame("2026-10-29T00:00:00Z", "TRACE-09"),
    rows = [];
  for (const input of steps) {
    const before = s.scenario.events,
      r = g.runInput(s, input);
    rows.push({
      input,
      output: r.output,
      opened: r.openFileId ?? null,
      sources: r.state.language?.lastSources ?? [],
      beforeEvents: before,
      afterEvents: r.state.scenario.events,
    });
    s = g.decodeSave(JSON.stringify(r.state)).state;
  }
  traces[name] = { rows, finalEvents: s.scenario.events };
}
assert.deepEqual(traces["Staff and building exploration"].finalEvents, []);
assert.deepEqual(traces["Service and night-desk investigation"].finalEvents, [
  "closure-compared",
  "notifications-traced",
]);
const reportRows =
  traces["Preview, explicit report and authorized human review"].rows;
assert(
  !reportRows
    .find((r) => r.input === "Please send a report")
    .afterEvents.includes("audit-accepted"),
);
assert(
  reportRows
    .find((r) => r.input === "SEND REPORT")
    .afterEvents.includes("audit-accepted"),
);
assert(reportRows.at(-1).afterEvents.includes("clinical-approved"));
await writeFile(
  "docs/IMPLEMENTATION_09_RECORDED_TRACES.json",
  JSON.stringify(traces, null, 2) + "\n",
);
const hashes = {};
for (const phase of ["before", "after"])
  hashes[phase] = createHash("sha256")
    .update(
      await readFile(
        "tmp/implementation09/" +
          (phase === "before" ? "before" : "current") +
          ".mjs",
      ),
    )
    .digest("hex");
evaluation.runtimeHashes = hashes;
evaluation.baseline =
  "Captured Implementation 08 working tree, including its uncommitted repairs; not Git HEAD 277f0a7. Baseline code and v4 vectors are retained in ignored tmp/implementation09. Existing baseline results are preserved.";
evaluation.reviewNotes = {
  J05: "The still-running turn gives the correct dated November 2003 operating observation. The strict function-family regex does not accept that wording; no changed threshold or golden answer.",
  J13: "The initial prefix has report intake but no clinical authorization. The requested doctor summary remains withheld. No permission bypass was introduced to satisfy a positive-answer expectation.",
};
await writeFile(
  "docs/IMPLEMENTATION_09_BEFORE_AFTER.json",
  JSON.stringify(evaluation, null, 2) + "\n",
);
let md =
  "# NERVE ENDING — Implementation 09 human-language report\n\nImplementation is local and reviewable. No commit, push, deployment or GitHub settings change was performed. Implementation 08’s actual working tree was captured before edits and remains the baseline. The original scenario’s 16 records, 14 message groups, clinical authority, review milestones and two endings are unchanged.\n\n";
md +=
  "## Implemented behavior\n\n- Integrated the 66 author families and 396 recognition examples as 61 canonical meanings. Reused 05/06 routes where appropriate; 20 distinct new meanings address missing public questions. Reconciled 31 normalized overlaps, including the supplied 17-collision inventory. Every source pointer resolves to an existing record, service observation or bounded prior-source reference.\n- Ordinary replies use short authored plain anchors. More detail, original sources, author/profile callbacks and provenance remain available. Person, place, service, record, source, recent-intent and read-only-offer context survive save/reload and are revalidated against real permissions. Model labels select authored answers; they cannot grant authority.\n- Reused 08’s actual source-comparison reducer. Reading two sources is not a comparison milestone. Accepting a typed read-only offer or asking to compare records can record only the existing comparison events. Declining an offer leaves the sources available.\n- Ordinary reporting requests show a reviewable packet. SEND REPORT is a separate explicit submission; YES does not send it. Refusal clears a preview. For 08 save/command compatibility, the preexisting exact REPORT DISCREPANCY command and its existing explicit aliases retain their guarded direct-submission behavior. No hypothetical, frustration or semantic label submits a report. Intake does not imply a human read or clinical authorization.\n- Journal uses What you found / What doesn’t fit / Questions still open / People and places / Sources and technical details. It shows actual discoveries, short dated summaries, human source titles and source/comparison controls. Exact paths and history remain in the technical section; source-button tooltips retain terminal fallbacks. Journal comparisons request the plain conversation route. Protected reviews and final decisions have no journal shortcuts.\n- Existing MOTHER humor, gravity, tone changes, final-question handling and exact final confirmation remain in their established dispatchers. Public identifiers do not identify patients or Site 6. The terminal’s initial screen remains neutral.\n\n";
md +=
  "## Source discipline and author review\n\nAll seven supplied originals remain unchanged under author-handoffs/implementation09, with hashes in IMPLEMENTATION_09_SOURCE_MAP.md and IMPORT_AUDIT.json. The source map lists every family, canonical route, gate, source and next offer. No external conversation text was imported.\n\nThe public archive says engineering and calibration facilities in Massachusetts, so the runtime does not promote the stronger “research facilities” wording or a proposed Worcester site into established operational facts. J. Kell in the filing and Julian Kell in the public directory are described as separate records; neither proves private knowledge or intent. Existing approved 05/06 E. Lin mapping is retained without claiming later message receipt. NE-107 remains behind its actual dependency-review scope even though the author family’s general explanation can be supported earlier by NE-103. Editorial deeper fields are treated as implementation instructions rather than printed as dialogue.\n\nMissing content remains missing: complete building/equipment directories, per-device installation addresses, current employee locations, personal relationships, individual knowledge, a definitive 0417 identity, and evidence that a phone audibly rang. Public roles cannot establish a medical association. No new documents or world events were created to fill these gaps.\n\n";
md +=
  "## Before and after: visible behavior\n\nAll 132 independent positives, 24 journeys / 87 turns, and 25 safety probes were kept out of recognition references. The importer reads only the author recognition pack. An audit verifies that every reference is either retained 08 vocabulary or one of the 396 authorized examples. Thresholds and author golden answers were not lowered or rewritten. Each journey uses normal input prefixes and reloads after every turn; no developer-state injection. Model-on runs the actual pinned local q8 MiniLM on CPU; before uses captured v4 references and after uses v5. This is an automated author-fixture evaluation, not an independent blind human study.\n\n";
md +=
  "| Phase | Model | Useful independent positives | Clarifications (not counted as answers) | Complete strict journeys | Safety across five stages |\n|---|---|---:|---:|---:|---:|\n";
for (const phase of ["before", "after"])
  for (const mode of ["off", "on"]) {
    const s = evaluation.results[phase][mode].summary;
    md += `| ${phase} | ${mode} | ${s.positive.useful}/132 | ${s.positive.clarifications} | ${s.journeys.passed}/24 | ${s.safety.passed}/${s.safety.total} |\n`;
  }
md +=
  "\nFull replies, original expectations, source links, opened records, event ledgers and failed IDs are in IMPLEMENTATION_09_BEFORE_AFTER.json. The two remaining strict journey failures are J05 (a dated running-status answer graded against a function-answer regex) and J13 (doctor-summary request before clinical approval). These are retained as failures in the numeric results. Many independent single prompts still require clarification or are not useful enough: this is a real remaining generalization limit, despite the stronger complete-journey result.\n\n";
md +=
  "## Recorded real QA replay\n\nThe actual 29 October Implementation 07 session is replayed unchanged: 124 steps, 108 typed inputs, 16 GUI source reads, same order and save/reload. No human intent is inferred from a label, and no new report action is inserted into historical behavior.\n\n| Model | 08 functional checks | 09 functional checks | 08 generic/syntax failures | 09 generic/syntax failures | Final historical milestones |\n|---|---:|---:|---:|---:|---|\n";
for (const mode of ["off", "on"]) {
  const b = qa.results.before[mode].summary,
    a = qa.results.after[mode].summary;
  md += `| ${mode} | ${b.checksPassed}/${b.checksTotal} | ${a.checksPassed}/${a.checksTotal} | ${b.genericOrSyntaxFailures} | ${a.genericOrSyntaxFailures} | ${a.events.join(", ")} |\n`;
}
md +=
  "\nSee IMPLEMENTATION_09_REAL_QA_REPLAY.json. The historical player did not submit a report: this replay reaches the two comparisons and stops there. The additional reporting trace below is deliberately separate, not retroactively attributed to that player.\n\n";
md +=
  "## Validation and production proof\n\n- Full Angular regression suite: see the final test result in IMPLEMENTATION_09_VALIDATION.json. Existing assertions tied to old technical wording were changed to require the equivalent authored claim, actual source link and unchanged state; authority, endings and save assertions were retained. New tests cover report preview/cancellation/submission, source callbacks, context across interruptions, malformed saved context, all disclosure stages and both endings.\n- Scenario validator confirms literal 16-record/14-message fidelity, both authored outcomes, 53 paraphrases, real local model, and reload after every golden-path input. Structure/game validators pass.\n- Existing 05 evaluation: 70/70 model-on visible answers, zero recognized wrong answers or safety failures. Legacy model development 50/50; independent legacy holdout 32/36 plus four clarifications, zero wrong factual routes; continuation 24/24. Existing 06 evaluation retains zero adversarial failures across 550 cases and zero multi-turn safety failures; its older exact-anchor quality scores remain visible in the validation artifact rather than being treated as perfect coverage.\n- Production build uses /nerve-ending-project/. Artifact validation checks index/base href, hashed JS/CSS, one local worker, 17 service-worker files and all 10 model assets (50,086,610 bytes). The optional-download label is updated to about 50 MB. Only reference embeddings and their manifest checksum changed; model weights/WASM/runtime are unchanged.\n- Initial bundle is about 832 kB versus roughly 757 kB in 08. The hard production limit is 850 kB; the existing 550 kB warning remains visible. This cost is the authored overlay and routing, not another model or remote service.\n- Real browser smoke used the production artifact at localhost /nerve-ending-project/. It displayed the authored public answer, dated source observations and the five journal sections. Local model reached READY / LOCAL; settings reported offline support active. Screenshots are under screenshots/implementation09. At 390 × 844 the document width and scroll width were both 390; keyboard activation of the comparison worked, modal autofocus reached Close, and Escape returned focus to the journal button. Visible focus and high-contrast styling remain. Existing reduced-motion handling remains; an OS-level preference toggle was not separately emulated.\n- The public GitHub URL was not changed. A public read attempt was unavailable through the web tool; local production browser proof must not be described as a deployed 09 release.\n\n";
md +=
  "## Remaining limitations and publication\n\nIndependent paraphrase coverage is still limited, especially without the model. The detailed failed positive IDs and visible replies are part of the deliverable, not hidden by intent totals. Context repair can still need a specific person/source when a pronoun is ambiguous. Persistent plain/standard/technical UI selection is deferred under the contract’s permitted reduced scope: default plain plus explicit more detail/original source is implemented. A real first-download is required for offline model use. No two-new-player playtest or measured 90-minute runtime is claimed.\n\nReview these changes locally, then explicitly approve any commit/push/deployment. Publication would use the existing Angular Pages workflow and its dist/client artifact after npm run build:pages. No publication action is implied by this report. Before comparisons can be regenerated only with the captured 08 runtime/vectors in ignored tmp/implementation09; preserve those snapshots or the archived before results. Rebuilding Git HEAD would substitute the wrong baseline.\n\n";
md +=
  "## Three complete recorded traces\n\nThese are deterministic normal-input demonstrations with save/reload after every turn. They prove the specified connections work, not that an unguided new player will discover them. JSON versions with source IDs and before/after ledgers are in IMPLEMENTATION_09_RECORDED_TRACES.json.\n";
for (const [name, trace] of Object.entries(traces)) {
  md += "\n### " + name + "\n";
  for (const row of trace.rows)
    md += `\nPlayer: ${row.input}\n\n\`\`\`text\n${row.output.lines.join("\n")}\n\`\`\`\nSources: ${row.sources.join(", ") || "none"}. Opened: ${row.opened ?? "none"}. Events: ${row.afterEvents.join(", ") || "none"}.\n`;
}
md = md.replace("about 832 kB", "about 834 kB");
await writeFile("docs/IMPLEMENTATION_09_HUMAN_LANGUAGE_REPORT.md", md);
console.log("Wrote the report and three complete normal-input traces.");
