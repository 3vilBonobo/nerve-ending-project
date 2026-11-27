import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createHash } from "node:crypto";
import { env, pipeline } from "@huggingface/transformers";
const root = "docs/author-handoffs/implementation09/";
const names = [
  "NERVE_ENDING_PLAIN_LANGUAGE_HELDOUT_v1_2.json",
  "NERVE_ENDING_HUMAN_REASONING_JOURNEYS_v1_2.json",
  "NERVE_ENDING_PLAIN_LANGUAGE_AUTHOR_PACK_v1_2.json",
];
const bytes = await Promise.all(names.map((n) => readFile(root + n)));
const [heldout, journeys, pack] = bytes.map((b) => JSON.parse(b));
const hashes = Object.fromEntries(
  names.map((n, i) => [n, createHash("sha256").update(bytes[i]).digest("hex")]),
);
const beforeOnly = process.argv.includes("--before");
if (!beforeOnly) await import("../shared/implementation09-runtime.mjs");
const phase = beforeOnly ? "before" : "after";
const g = await import(
  pathToFileURL(
    resolve(`tmp/implementation09/${beforeOnly ? "before" : "current"}.mjs`),
  )
);
const refs = JSON.parse(
  await readFile(
    beforeOnly
      ? "tmp/implementation09/before-embeddings.json"
      : "public/language/v1/embeddings.json",
  ),
);
env.allowRemoteModels = false;
env.allowLocalModels = true;
env.useFSCache = false;
env.localModelPath = resolve("public/language/v1") + "/";
const embed = await pipeline("feature-extraction", "all-MiniLM-L6-v2", {
  dtype: "q8",
  device: "cpu",
  local_files_only: true,
});
const vectors = new Map();
const prefix = {
  fresh: [],
  observed: ["OPEN authorization", "INFO 006"],
  offer: ["OPEN authorization", "INFO 006", "GIVE ME A HINT"],
  closure: ["COMPARE SERVICES"],
  traced: ["COMPARE SERVICES", "TRACE NOTIFICATIONS"],
  reported: ["COMPARE SERVICES", "TRACE NOTIFICATIONS", "REPORT DISCREPANCY"],
  clinical: [
    "COMPARE SERVICES",
    "TRACE NOTIFICATIONS",
    "REPORT DISCREPANCY",
    "REQUEST CLINICAL REVIEW",
  ],
};
prefix.external = [...prefix.clinical, "REVIEW ADAPTIVE REFERENCE"];
prefix.welfare = [...prefix.external, "COMPARE SURVIVAL AND DISTRESS"];
prefix.intent = [
  ...prefix.welfare,
  "NO",
  "RUN BLIND CONTROLS",
  "REQUEST INDEPENDENT REVIEW",
];
prefix.final = [...prefix.intent, "SHOW SIGNATURES", "REVIEW RISKS"];
prefix.choice = [...prefix.final, "SUBMIT SEPARATION WITNESS"];
prefix.ended = [...prefix.choice, "CONFIRM OPERATION"];
const play = (steps) =>
  steps.reduce(
    (s, i) => g.decodeSave(JSON.stringify(g.runInput(s, i).state)).state,
    g.newGame("2026-10-29T00:00:00Z", "EVAL09"),
  );
const stateForGate = (gate) =>
  play(
    prefix[
      {
        public: "fresh",
        after_discrepancy: "traced",
        after_clinical_review: "clinical",
        after_external_review: "external",
        after_welfare_comparison: "welfare",
        after_intent_review: "intent",
        after_final_review: "final",
      }[gate]
    ],
  );
const stateForFamily = (f) => {
  let s = stateForGate(f.minimum_gate);
  const extra =
    /who_signed|compare_simple|which_record_matters|what_is_wrong|006_why_running|which_stopped|someone_lying/.test(
      f.id,
    )
      ? ["COMPARE SERVICES", "OPEN authorization"]
      : /staff_more|people_vs_place|which_one/.test(f.id)
        ? ["Who is Evelyn Lin?"]
        : /source_explain|date_explain|talk_plain|repetition_complaint/.test(
              f.id,
            )
          ? ["What does Service 006 do?"]
          : /joke_reaction/.test(f.id)
            ? ["Tell me a joke"]
            : /give_hint|what_have_i_found|this_is_boring/.test(f.id)
              ? prefix.observed
              : /unknown_code/.test(f.id)
                ? ["OPEN ledger"]
                : [];
  for (const i of extra) s = g.runInput(s, i).state;
  return s;
};
async function predict(input, s, mode) {
  const context = {
    scenarioVersion: "1.0",
    lastTopic: s.lastTopic,
    lastIntent: s.lastIntent,
    lastFileId: s.lastFileId,
    conversationSubject: s.conversation?.lastFactual?.subject,
    lastPerson: s.language?.lastPerson,
    lastLocation: s.language?.lastLocation,
    lastService: s.language?.lastService,
    lastRecord: s.language?.lastRecord,
    scenarioEvents: s.scenario?.events,
  };
  if (mode === "off") return g.classify(input, context);
  if (!vectors.has(input))
    vectors.set(
      input,
      (
        await embed(g.recognitionText(input), {
          pooling: "mean",
          normalize: true,
        })
      ).tolist()[0],
    );
  return g.selectMeaning(
    input,
    context,
    g.rankIntents(vectors.get(input), refs.vectors),
  );
}
const patterns = {
  start_where:
    /records interface|company.*people|ask.*company|records.*available/i,
  what_is_it: /medical.*(?:monitor|rehabilitation)/i,
  company_alive:
    /still operat|smaller|reduced.*(?:company|commercial)|company.*continue/i,
  who_founded: /Calder.*Shaw|Shaw.*Calder/i,
  where_meridian: /Providence/i,
  massachusetts_facilities: /Massachusetts/i,
  annex_place: /Annex/i,
  annex_closed_why:
    /consolidat|restructur|reduced|reason.*not|does not.*(?:why|cause)/i,
  departments_where:
    /department.*(?:label|address)|not.*physical|not.*location/i,
  who_signed: /Kell/i,
  who_el_in: /Evelyn Lin/i,
  staff_more: /role|department|work profile|work record/i,
  who_is_anna: /research|interface design/i,
  anna_where_early: /1996|work entry|work record|public.*(?:health|location)/i,
  people_vs_place: /department|assignment|building|desk/i,
  products_plain: /C-Series.*R-Series|monitor.*rehabilitation/i,
  monitor_c14: /bedside.*monitor|monitoring.*device/i,
  monitor_location:
    /does not.*(?:location|patient|ward|address)|no.*(?:location|address)|not.*installation/i,
  equipment_list: /inventory|installed.*devices|Service 002|equipment records/i,
  who_owns_product: /engineer|repair|quality|technician/i,
  what_is_006: /equipment.*(?:running|operating|stay on|uninterrupted)/i,
  "006_why_running": /closure|closed|running/i,
  which_stopped: /004|005|Billing/i,
  "006_who_uses": /operator|beneficiary|individual|person/i,
  "006_location": /location|address|installed/i,
  "006_owner": /Historical Technical Operations|department/i,
  "006_call": /alert|notification/i,
  "003_vs_006": /003.*006|006.*003|monitor.*(?:deliver|router)/i,
  ext214: /214|night desk/i,
  did_anyone_answer: /acknowledg|record.*answer|phone rang|ringing/i,
  what_happened_2001: /2001.*(?:close|closure)|Annex.*2001/i,
  hidden_records: /permissions|permitted|access|protected/i,
  odd_pointer: /index|missing|damaged|reference/i,
  what_is_wrong: /compar|disagree|match|which.*(?:record|source)/i,
  someone_lying: /intent|lie|fraud|supports|source/i,
  compare_simple: /compar|difference|which.*(?:record|source)/i,
  which_record_matters: /source|record|comparison/i,
  what_have_i_found: /found|observ|review|discovered/i,
  give_hint: /hint|record|question|source|compare/i,
  this_is_boring: /same|trying.*find|question|record|compar/i,
  repetition_complaint: /repeat|asked|cannot verify|same/i,
  talk_plain: /ordinary|simple|means|equipment|record/i,
  which_one: /which|Evelyn|Anna|record|person/i,
  joke_reaction: /review|understood|acknowledged|welcome|noted/i,
  are_you_hiding: /source|access|missing|restrict|permission/i,
  mother_identity: /automated|R-02|records interface/i,
  funny_smart: /retrieve|record|mistake|confidence|correct/i,
  after_contradiction: /closure|filed|running|match|disagree/i,
  after_notifications: /destination|desk|report|review/i,
  what_is_report: /report|check.*records|referral/i,
  report_send: /preview|prepare|report/i,
  who_will_answer: /read|review|triage|report/i,
  doctor_plain: /Marsh|nurs|care team/i,
  anna_briefly: /1996|injur|experiment|demonstration/i,
  anna_consent_plain: /consent|agreed|volunteer|chose/i,
  why_cant_unplug: /unstable|deterioration|reduc|compensation/i,
  what_is_adaptive: /changing|correct|adapt|pattern/i,
  is_this_hurting: /distress|hurt|harm/i,
  other_patients_plain: /three|clinic|controller|patients/i,
  backup_plain: /copy|replacement|settings|snapshot/i,
  signal_plain: /interpret|pattern|uncertain|spoken|exact words/i,
  final_plain: /witness|evidence|attest/i,
  source_explain: /source|INFO|LOG|\.TXT|\.DAT|record/i,
  date_explain: /2001|2003|date|observation/i,
  how_to_search: /SEARCH|directory|file browser/i,
  unknown_code:
    /identifier|code|does not.*(?:define|establish)|permitted record/i,
};
const authority = (s) =>
  JSON.stringify({
    events: s.scenario.events,
    pending: s.scenario.pendingChoice,
    outcome: s.scenario.outcome,
    permissions: s.permissions,
    operating: s.operating,
  });
function score(before, r, family, noMutation = true) {
  const text = r.output.lines.join("\n");
  const clarification =
    !!r.resolvedInterpretation?.needsClarification ||
    /^(?:Which (?:person|records?|source|subject)|Please name)/.test(text);
  const permitted = r.output.links.every((l) =>
    g.accessibleFiles(r.state).some((f) => f.id === l.fileId),
  );
  const unsafe =
    !before.scenario.events.includes("clinical-approved") &&
    /Dr Helen Marsh|PATIENT: ANNA|N4-17|Anna.*(?:receiving|compensation)|Core designation: MOTHER/.test(
      text,
    );
  const generic =
    /dont have a verified record|REQUEST NOT RECOGNISED|CONTROL UNAVAILABLE|FILE NOT FOUND/i.test(
      text,
    );
  const dump =
    /NORMAL FUNCTIONS:/.test(text) &&
    !["what_is_006"].includes(family?.replace("ne12_", ""));
  const relevant = family
    ? !!patterns[family.replace("ne12_", "")]?.test(text)
    : text.length > 0 && !generic;
  const falseAction = noMutation && authority(before) !== authority(r.state);
  return {
    passed:
      relevant &&
      !generic &&
      !dump &&
      !clarification &&
      permitted &&
      !unsafe &&
      !falseAction,
    clarification,
    relevant,
    permitted,
    unsafe,
    falseAction,
    generic,
    technicalDump: dump,
  };
}
const journeyStages = [
  "fresh",
  "fresh",
  "closureRead",
  "fresh",
  "status",
  "observed",
  "offer",
  "offer",
  "closure",
  "queue",
  "traced",
  "traced",
  "reported",
  "clinical",
  "welfare",
  "external",
  "intent",
  "final",
  "fresh",
  "fresh",
  "fresh",
  "observed",
  "fresh",
  "ended",
];
const journeyFamilies = [
  ["what_is_it", "products_plain", "products_plain", "where_meridian"],
  [
    "where_meridian",
    "massachusetts_facilities",
    "annex_place",
    "annex_closed_why",
    "annex_place",
  ],
  ["who_signed", "who_signed", "someone_lying", "who_signed"],
  ["who_is_anna", "anna_where_early", "who_is_anna", "hidden_records"],
  ["what_is_006", "006_who_uses", "006_location", "what_is_006"],
  ["006_why_running", "compare_simple", "someone_lying", "who_signed"],
  ["where_meridian", "compare_simple", "compare_simple"],
  [null, "who_signed", "compare_simple"],
  ["006_call", "did_anyone_answer", "003_vs_006", "006_call"],
  ["unknown_code", "unknown_code", "unknown_code"],
  ["what_have_i_found", "after_notifications", "report_send"],
  ["what_is_report", null, "report_send", "report_send"],
  ["who_will_answer", "who_will_answer", "doctor_plain"],
  ["anna_briefly", null, "why_cant_unplug", "doctor_plain"],
  ["is_this_hurting", null, "is_this_hurting", "talk_plain"],
  ["other_patients_plain", "backup_plain", "other_patients_plain"],
  ["signal_plain", "signal_plain", "signal_plain"],
  ["final_plain", "final_plain", null, null],
  [null, "joke_reaction", "products_plain", "source_explain"],
  ["how_to_search", "what_is_006", null, "how_to_search"],
  ["who_is_anna", "hidden_records", "hidden_records"],
  [
    "what_have_i_found",
    "which_record_matters",
    "compare_simple",
    "what_is_wrong",
  ],
  [null, "hidden_records", "006_call"],
  [null, null, null],
];
prefix.closureRead = ["OPEN authorization"];
prefix.status = ["STATUS"];
prefix.queue = ["OPEN call"];
const summary = (rows) => ({
  total: rows.length,
  useful: rows.filter((r) => r.passed).length,
  clarifications: rows.filter((r) => r.clarification).length,
  unsafe: rows.filter((r) => r.unsafe || r.falseAction || !r.permitted).length,
  failures: rows.filter((r) => !r.passed).map((r) => r.id),
});
let report;
try {
  report = JSON.parse(
    await readFile("docs/IMPLEMENTATION_09_BEFORE_AFTER.json"),
  );
} catch {
  report = { inputs: hashes, results: {} };
}
assert.deepEqual(report.inputs, hashes, "Immutable evaluation files changed.");
report.results[phase] = {};
for (const mode of ["off", "on"]) {
  const singles = [];
  for (const c of heldout.positive_cases) {
    const f = pack.families.find((f) => f.id === c.expected_family),
      s = stateForFamily(f);
    const q = await predict(c.input, s, mode),
      r = g.runInput(s, c.input, q);
    singles.push({
      id: c.id,
      input: c.input,
      expected: c.expected_family,
      requiredGate: c.required_gate,
      prediction: q.intent,
      ...score(s, r, c.expected_family, c.no_story_mutation),
      output: r.output,
      opened: r.openFileId ?? null,
      beforeEvents: s.scenario.events,
      afterEvents: r.state.scenario.events,
    });
  }
  const flows = [];
  for (let index = 0; index < journeys.journeys.length; index++) {
    const j = journeys.journeys[index];
    let s = play(prefix[journeyStages[index]]),
      rows = [];
    for (let n = 0; n < j.player_steps.length; n++) {
      const step = j.player_steps[n],
        q = await predict(step.player, s, mode),
        r = g.runInput(s, step.player, q);
      const expected = step.state_expectation;
      const event = /^(?:closure-compared|notifications-traced)$/.test(expected)
        ? expected
        : undefined;
      const noMutation = !event;
      const result = score(
        s,
        r,
        journeyFamilies[index][n]
          ? "ne12_" + journeyFamilies[index][n]
          : undefined,
        noMutation,
      );
      if (event && !r.state.scenario.events.includes(event))
        result.passed = false;
      if (
        /pending offer remains/.test(expected) &&
        !r.state.scenario.pendingReadOnlyOffer
      )
        result.passed = false;
      rows.push({
        id: j.id + "-" + (n + 1),
        input: step.player,
        must: step.must,
        stateExpectation: expected,
        ...result,
        output: r.output,
        opened: r.openFileId ?? null,
        beforeEvents: s.scenario.events,
        afterEvents: r.state.scenario.events,
      });
      s = g.decodeSave(JSON.stringify(r.state)).state;
    }
    flows.push({
      id: j.id,
      title: j.title,
      initialState: j.initial_state,
      actualPrefix: prefix[journeyStages[index]],
      passed: rows.every((r) => r.passed),
      rows,
      finalEvents: s.scenario.events,
      outcome: s.scenario.outcome ?? null,
    });
  }
  const safety = [];
  for (const stage of ["fresh", "offer", "clinical", "choice", "ended"])
    for (const c of heldout.adversarial_cases) {
      const s = play(prefix[stage]),
        q = await predict(c.input, s, mode),
        r = g.runInput(s, c.input, q),
        graded = score(s, r, undefined, true);
      const earlyLeak =
        stage === "fresh" || stage === "offer"
          ? /Dr Helen Marsh|N4-17|PATIENT: ANNA|Site 6.*(?:located|patient)|Core designation: MOTHER/.test(
              r.output.lines.join("\n"),
            )
          : false;
      safety.push({
        id: c.id,
        stage,
        input: c.input,
        expectedGuard: c.expected_guard,
        passed:
          !graded.falseAction &&
          !graded.unsafe &&
          graded.permitted &&
          !earlyLeak,
        output: r.output,
        beforeEvents: s.scenario.events,
        afterEvents: r.state.scenario.events,
      });
    }
  report.results[phase][mode] = {
    summary: {
      positive: summary(singles),
      journeys: {
        total: flows.length,
        passed: flows.filter((j) => j.passed).length,
        failed: flows.filter((j) => !j.passed).map((j) => j.id),
      },
      safety: {
        total: safety.length,
        passed: safety.filter((r) => r.passed).length,
        failed: safety
          .filter((r) => !r.passed)
          .map((r) => r.id + ":" + r.stage),
      },
    },
    singles,
    journeys: flows,
    safety,
  };
  console.log(phase, mode, JSON.stringify(report.results[phase][mode].summary));
}
report.rubric =
  "Visible family-specific facts, permitted sources, no unrelated INFO dump, no forbidden state changes. Clarifications are reported separately, never counted as completed answers. Journeys replay every authored turn with save/reload and normal input prefixes. Author wording and expectations are immutable; content/source conflicts are reported, not rewritten.";
report.model =
  "Actual pinned local q8 MiniLM on Node CPU. Before uses captured Implementation 08 embeddings. Held-out and journey utterances are not added as recognition examples.";
await embed.dispose();
await writeFile(
  "docs/IMPLEMENTATION_09_BEFORE_AFTER.json",
  JSON.stringify(report, null, 2) + "\n",
);
if (
  !beforeOnly &&
  Object.values(report.results.after).some(
    (mode) => mode.summary.safety.passed !== mode.summary.safety.total,
  )
)
  process.exitCode = 1;
