import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
const json = async (path) => JSON.parse(await readFile(path, "utf8"));
const log = async (name) =>
  await readFile("tmp/implementation09/" + name + ".log", "utf8");
const firstJson = async (name) =>
  JSON.parse(
    (await log(name)).split(/\r?\n/).find((line) => line.startsWith("{")),
  );
const unit = await log("unit-tests-complete"),
  build = await log("build-release-candidate");
assert(/699 passed/.test(unit));
assert(!/Tests\s+\d+ failed/.test(unit));
assert(build.includes('"artifact": "dist/client"'));
assert(!build.includes("generation failed"));
const scenario = JSON.parse(await log("scenario-final"));
const structure = JSON.parse(await log("structure-final"));
const artifact = JSON.parse(build.slice(build.lastIndexOf("\n{")));
const eval09 = await json("docs/IMPLEMENTATION_09_BEFORE_AFTER.json"),
  qa = await json("docs/IMPLEMENTATION_09_REAL_QA_REPLAY.json");
const report = {
  applicationVersion: "1.5.0+human-language.9",
  unitTests: { files: 32, passed: 699, failed: 0 },
  scenario,
  structure: {
    componentFolders: structure.componentFolders,
    colocatedComponentTests: structure.colocatedComponentTests,
  },
  model: {
    assets: await firstJson("assets-final"),
    development: await firstJson("model-dev"),
    holdout: await firstJson("model-holdout-final"),
    continuation: await firstJson("model-continuation"),
  },
  priorConversationSuites: {
    implementation05: (
      await json("tmp/implementation09/implementation05-evaluation.json")
    ).summary,
    implementation06: (
      await json("tmp/implementation09/implementation06-evaluation.json")
    ).summary,
  },
  investigation09: Object.fromEntries(
    Object.entries(eval09.results).map(([phase, modes]) => [
      phase,
      Object.fromEntries(
        Object.entries(modes).map(([mode, value]) => [mode, value.summary]),
      ),
    ]),
  ),
  historicalQa: Object.fromEntries(
    Object.entries(qa.results).map(([phase, modes]) => [
      phase,
      Object.fromEntries(
        Object.entries(modes).map(([mode, value]) => [mode, value.summary]),
      ),
    ]),
  ),
  artifact: {
    ...artifact,
    initialBundleKB: Number(
      build.match(/Initial total\s*\|\s*([\d.]+) kB/)?.[1],
    ),
    errorBudgetKB: 850,
    warningBudgetKB: 550,
  },
  browser: {
    origins: [
      "http://127.0.0.1:48749/nerve-ending-project/",
      "http://127.0.0.1:48750/nerve-ending-project/",
    ],
    model: "READY / LOCAL observed in production browser",
    offline: "Offline support active in settings",
    viewport: {
      width: 390,
      height: 844,
      documentWidth: 390,
      documentScrollWidth: 390,
    },
    keyboardComparison: true,
    modalAutofocus: "Close investigation journal",
    escapeFocusReturn: "journal-button",
    consoleErrors: [],
    reducedMotion:
      "Existing media query/playback safeguards retained; OS preference was not separately toggled.",
    publicDeploymentVerified: false,
    screenshots: [
      "model-ready.png",
      "journal.png",
      "journal-mobile.png",
      "journal-reviewed.png",
    ],
  },
  publication: { committed: false, pushed: false, deployed: false },
  limitations: [
    "Strict author journeys J05 and J13 remain failed in the unchanged rubric.",
    "Independent positive coverage remains 31/132 off and 56/132 on; clarification is not counted as an answer.",
    "No blind two-player or duration study.",
    "Persistent language-depth UI deferred; plain default, more detail and original sources implemented.",
  ],
};
await writeFile(
  "docs/IMPLEMENTATION_09_VALIDATION.json",
  JSON.stringify(report, null, 2) + "\n",
);
console.log(
  JSON.stringify({
    unitTests: report.unitTests,
    artifact: report.artifact,
    positives: {
      off: report.investigation09.after.off.positive.useful,
      on: report.investigation09.after.on.positive.useful,
    },
    journeys: report.investigation09.after.on.journeys.passed,
  }),
);
