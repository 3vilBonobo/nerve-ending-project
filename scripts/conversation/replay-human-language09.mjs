import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createHash } from "node:crypto";
import { env, pipeline } from "@huggingface/transformers";
await import("../shared/implementation09-runtime.mjs");
const fixtureBytes = await readFile("tests/investigation08-session.json"),
  fixture = JSON.parse(fixtureBytes);
env.allowRemoteModels = false;
env.allowLocalModels = true;
env.useFSCache = false;
env.localModelPath = resolve("public/language/v1") + "/";
const embed = await pipeline("feature-extraction", "all-MiniLM-L6-v2", {
    dtype: "q8",
    device: "cpu",
    local_files_only: true,
  }),
  cache = new Map(),
  results = {};
for (const phase of ["before", "after"]) {
  const g = await import(
    pathToFileURL(
      resolve(
        "tmp/implementation09/" +
          (phase === "before" ? "before" : "current") +
          ".mjs",
      ),
    )
  );
  const refs = JSON.parse(
    await readFile(
      phase === "before"
        ? "tmp/implementation09/before-embeddings.json"
        : "public/language/v1/embeddings.json",
    ),
  );
  results[phase] = {};
  for (const mode of ["off", "on"]) {
    let s = g.newGame("2026-10-29T15:26:24Z", "REPLAY-09");
    const rows = [];
    for (const step of fixture.steps) {
      let q;
      if (step.input) {
        const i = step.input,
          context = {
            scenarioVersion: "1.0",
            lastTopic: s.lastTopic,
            lastIntent: s.lastIntent,
            lastFileId: s.lastFileId,
            conversationSubject: s.conversation?.lastFactual?.subject,
            lastPerson: s.language?.lastPerson,
            lastService: s.language?.lastService,
            lastLocation: s.language?.lastLocation,
            lastRecord: s.language?.lastRecord,
            scenarioEvents: s.scenario.events,
          };
        if (mode === "off") q = g.classify(i, context);
        else {
          if (!cache.has(i))
            cache.set(
              i,
              (
                await embed(g.recognitionText(i), {
                  pooling: "mean",
                  normalize: true,
                })
              ).tolist()[0],
            );
          q = g.selectMeaning(
            i,
            context,
            g.rankIntents(cache.get(i), refs.vectors),
          );
        }
      }
      const r = step.read
        ? g.inspectFile(s, step.read)
        : g.runInput(s, step.input, q);
      s = g.decodeSave(JSON.stringify(r.state)).state;
      rows.push({
        ...step,
        output: r.output,
        opened: r.openFileId ?? null,
        events: s.scenario.events,
        pendingOffer: s.scenario.pendingReadOnlyOffer ?? null,
      });
    }
    const find = (input) => rows.find((r) => r.input?.toUpperCase() === input),
      body = (input) => find(input)?.output.lines.join(" ") ?? "";
    const checks = {
      readOnlyYes:
        find("YES")?.events.includes("closure-compared") &&
        !/Anna|MOTHER|clinical|CONFIRM OPERATION/.test(body("YES")),
      inspectTogether: find("INSPECT THEM TOGETHER")?.events.includes(
        "notifications-traced",
      ),
      annexAlias: find("OPEN ANNEX_TRANSFER_2001")?.opened === "annex-transfer",
      relativePath:
        find("OPEN ./PERSONNEL/WORK_DIRECTORY.TXT")?.opened ===
        "work-directory",
      personnelId: /Thomas Keene/.test(body("SEARCH P023")),
      recordId: find("SEARCH DOC-QA-03")?.output.links.some(
        (l) => l.fileId === "equipment-qa",
      ),
      infoSyntax: /CONTINUITY MONITOR/.test(body("INFO SERVICE 006")),
      sourceOrigin:
        /ORIGIN: Service 006|Service 006.*(?:alert|notification)/i.test(
          body("WHY IS SERVICE 006 CALLING?"),
        ),
      sourceOwnership:
        /no current individual user|individual|operator|person/i.test(
          body("WHO IS USING SERVICE 006"),
        ),
      sourceLocation:
        /PHYSICAL EQUIPMENT LOCATION \/ NOT ESTABLISHED|no verified.*address|not.*installed/i.test(
          body("WHERE IS SERVICE 006 EQUIPMENT LOCATED"),
        ),
      laughter: !/(?:dont have a verified|not recognised)/.test(body("HAHAHA")),
    };
    const summary = {
      steps: rows.length,
      playerInputs: rows.filter((r) => r.input).length,
      sourceReads: rows.filter((r) => r.read).length,
      checksPassed: Object.values(checks).filter(Boolean).length,
      checksTotal: Object.keys(checks).length,
      genericOrSyntaxFailures: rows.filter((r) =>
        /dont have a verified|FILE NOT FOUND|CONTROL UNAVAILABLE|Supported syntax: INFO/.test(
          r.output.lines.join(" "),
        ),
      ).length,
      events: s.scenario.events,
    };
    assert.deepEqual(
      s.scenario.events,
      ["closure-compared", "notifications-traced"],
      "Historical QA contained no report submission",
    );
    assert.equal(s.scenario.outcome, undefined);
    results[phase][mode] = { summary, checks, rows };
    console.log(phase, mode, JSON.stringify(summary));
  }
}
await embed.dispose();
await writeFile(
  "docs/IMPLEMENTATION_09_REAL_QA_REPLAY.json",
  JSON.stringify(
    {
      fixtureSha256: createHash("sha256").update(fixtureBytes).digest("hex"),
      scope:
        "Exact recorded Implementation 07 QA input/read order. Implementation 08 captured baseline versus Implementation 09. Same eleven visible-function checks accept both original technical wording and authored plain equivalents. No added historical actions, no blind-player claim. Before uses v4 references; after uses v5. Actual local q8 MiniLM CPU.",
      results,
    },
    null,
    2,
  ) + "\n",
);
