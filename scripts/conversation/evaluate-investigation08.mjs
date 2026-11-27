import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createHash } from "node:crypto";
import { env, pipeline } from "@huggingface/transformers";
await import("../shared/implementation08-runtime.mjs");
const fixtureBytes = await readFile("tests/investigation08-session.json");
const fixture = JSON.parse(fixtureBytes);
const fixtureSha256 = createHash("sha256").update(fixtureBytes).digest("hex");
let previous;
try {
  previous = JSON.parse(
    await readFile("docs/IMPLEMENTATION_08_REPLAY.json", "utf8"),
  );
} catch {
  /* First capture. */
}
let baseline;
try {
  baseline = await import(
    pathToFileURL(resolve("tmp/implementation08/before.mjs"))
  );
} catch (e) {
  if (!previous?.results?.before)
    throw new Error(
      "Capture Implementation 07 before editing, or retain the existing before results.",
      { cause: e },
    );
}
if (!baseline)
  assert.equal(
    previous.fixtureSha256,
    fixtureSha256,
    "Recorded baseline belongs to a different replay fixture.",
  );
const current = await import(
  pathToFileURL(resolve("tmp/implementation08/current.mjs"))
);
const references = JSON.parse(
  await readFile("public/language/v1/embeddings.json", "utf8"),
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
async function prediction(g, input, s, mode) {
  const context = {
    scenarioVersion: "1.0",
    lastTopic: s.lastTopic,
    lastIntent: s.lastIntent,
    lastFileId: s.lastFileId,
    conversationSubject: s.conversation?.lastFactual?.subject,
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
    g.rankIntents(vectors.get(input), references.vectors),
  );
}
const results = baseline ? {} : { before: previous.results.before };
for (const [phase, g] of Object.entries({
  ...(baseline ? { before: baseline } : {}),
  after: current,
})) {
  results[phase] = {};
  for (const mode of ["off", "on"]) {
    let s = g.newGame("2026-10-29T15:26:24Z", "REPLAY-08");
    const rows = [];
    for (const step of fixture.steps) {
      const r = step.read
        ? g.inspectFile(s, step.read)
        : g.runInput(s, step.input, await prediction(g, step.input, s, mode));
      s = g.decodeSave(JSON.stringify(r.state)).state;
      rows.push({
        ...step,
        output: r.output,
        opened: r.openFileId ?? null,
        events: s.scenario.events,
        pendingOffer: s.scenario.pendingReadOnlyOffer ?? null,
      });
    }
    const firstYes = rows.find((row) => row.input?.toUpperCase() === "YES");
    const find = (text) =>
      rows.find((row) => row.input?.toUpperCase() === text)?.output;
    const checks = {
      readOnlyYes:
        firstYes?.events.includes("closure-compared") &&
        !/patient|medical|clinical|CONFIRM OPERATION/i.test(
          firstYes.output.lines.join("\n"),
        ),
      inspectTogether: rows
        .find((row) => row.input?.toUpperCase() === "INSPECT THEM TOGETHER")
        ?.events.includes("notifications-traced"),
      annexAlias: rows.some(
        (row) =>
          row.input === "OPEN ANNEX_TRANSFER_2001" &&
          row.opened === "annex-transfer",
      ),
      relativePath: rows.some(
        (row) =>
          row.input?.toLowerCase() === "open ./personnel/work_directory.txt" &&
          row.opened === "work-directory",
      ),
      personnelId: /Thomas Keene/.test(
        find("SEARCH P023")?.lines.join("\n") ?? "",
      ),
      recordId: find("SEARCH DOC-QA-03")?.links.some(
        (link) => link.fileId === "equipment-qa",
      ),
      infoSyntax: /CONTINUITY MONITOR/.test(
        find("INFO SERVICE 006")?.lines.join("\n") ?? "",
      ),
      sourceOrigin: /ORIGIN: Service 006/.test(
        find("WHY IS SERVICE 006 CALLING?")?.lines.join("\n") ?? "",
      ),
      sourceOwnership: /no current individual user/i.test(
        find("WHO IS USING SERVICE 006")?.lines.join("\n") ?? "",
      ),
      sourceLocation: /PHYSICAL EQUIPMENT LOCATION \/ NOT ESTABLISHED/.test(
        find("WHERE IS SERVICE 006 EQUIPMENT LOCATED")?.lines.join("\n") ?? "",
      ),
      laughter: !/dont have a verified/.test(
        find("HAHAHA")?.lines.join("\n") ?? "dont have a verified",
      ),
    };
    const summary = {
      steps: rows.length,
      playerInputs: rows.filter((row) => row.input).length,
      sourceReads: rows.filter((row) => row.read).length,
      events: s.scenario.events,
      checksPassed: Object.values(checks).filter(Boolean).length,
      checksTotal: Object.keys(checks).length,
      genericOrSyntaxFailures: rows.filter((row) =>
        /dont have a verified|FILE NOT FOUND|CONTROL UNAVAILABLE|Supported syntax: INFO/.test(
          row.output.lines.join("\n"),
        ),
      ).length,
    };
    // The historical session did not request an integrity referral. Never auto-submit one.
    if (phase === "after") {
      assert(Object.values(checks).every(Boolean), JSON.stringify(checks));
      assert.deepEqual(s.scenario.events, [
        "closure-compared",
        "notifications-traced",
      ]);
      assert.equal(s.scenario.outcome, undefined);
      assert.equal(s.scenario.pendingChoice, undefined);
    }
    const guidedExtension = [];
    for (const input of [
      "GIVE ME A HINT",
      "Please report this discrepancy",
      "GIVE ME A HINT",
      "Call a doctor",
      "GIVE ME A HINT",
      "Can you review the adaptive reference?",
      "GIVE ME A HINT",
      "Can you compare survival and distress?",
    ]) {
      const r = g.runInput(s, input, await prediction(g, input, s, mode));
      s = g.decodeSave(JSON.stringify(r.state)).state;
      guidedExtension.push({
        input,
        output: r.output,
        events: s.scenario.events,
      });
    }
    if (phase === "after") {
      assert(s.scenario.events.includes("clinical-approved"));
      assert(s.scenario.events.includes("welfare-compared"));
      assert.equal(s.scenario.motherQuestion, "offered");
      assert.equal(s.scenario.pendingChoice, undefined);
    }
    results[phase][mode] = { summary, checks, rows, guidedExtension };
    console.log(phase, mode, JSON.stringify(summary));
  }
}
await embed.dispose();
await writeFile(
  "docs/IMPLEMENTATION_08_REPLAY.json",
  JSON.stringify(
    {
      scope:
        "Replay of the supplied Implementation 07 QA inputs and GUI source reads, preserving order and reloading after each interaction. Model on uses the actual pinned local q8 MiniLM on Node CPU. Not a blind player study. No recognition examples or model weights changed.",
      fixtureSha256,
      baselineSourceCommit: "277f0a7",
      baselineSha256: baseline
        ? createHash("sha256")
            .update(await readFile("tmp/implementation08/before.mjs"))
            .digest("hex")
        : previous.baselineSha256,
      currentRuntimeSha256: createHash("sha256")
        .update(await readFile("tmp/implementation08/current.mjs"))
        .digest("hex"),
      baselineExecuted: !!baseline,
      results,
    },
    null,
    2,
  ) + "\n",
);
let transcript =
  "# Implementation 08 — recorded-session before/after\n\nActual reducer outputs, model off. Full model-on results are in IMPLEMENTATION_08_REPLAY.json.\n";
for (const [phase, modes] of Object.entries(results)) {
  transcript += `\n## ${phase}\n\n${JSON.stringify(modes.off.summary)}\n`;
  for (const row of modes.off.rows.filter((row) =>
    /^(?:YES|INSPECT THEM TOGETHER|WHY IS SERVICE 006 CALLING\?|WHO IS USING SERVICE 006|WHERE IS SERVICE 006 EQUIPMENT LOCATED|INFO SERVICE 006|OPEN ANNEX_TRANSFER_2001)$/i.test(
      row.input ?? "",
    ),
  )) {
    transcript += `\nPLAYER: ${row.input}\n\n\`\`\`text\n${row.output.lines.join("\n")}\n\`\`\`\nEvents: ${row.events.join(", ") || "none"}.\n`;
  }
}
await writeFile("docs/IMPLEMENTATION_08_BEFORE_AFTER.md", transcript);
