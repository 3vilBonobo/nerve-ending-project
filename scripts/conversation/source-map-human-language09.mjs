import assert from "node:assert/strict";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createHash } from "node:crypto";
await import("../shared/implementation09-runtime.mjs");
const g = await import(
  pathToFileURL(resolve("tmp/implementation09/current.mjs"))
);
const folder = "docs/author-handoffs/implementation09/",
  names = await readdir(folder),
  hashes = {};
for (const name of names)
  hashes[name] = createHash("sha256")
    .update(await readFile(folder + name))
    .digest("hex");
const pack = JSON.parse(
  await readFile(folder + "NERVE_ENDING_PLAIN_LANGUAGE_AUTHOR_PACK_v1_2.json"),
);
assert.equal(g.PLAIN_FAMILIES.length, 66);
assert.equal(g.PLAIN_FAMILIES.flatMap((f) => f.examples).length, 396);
const before = JSON.parse(
  await readFile("tmp/implementation09/before-embeddings.json"),
);
const old = new Set(before.texts.map(g.plainKey)),
  authored = new Set(
    pack.families.flatMap((f) => f.player_utterances.map(g.plainKey)),
  );
for (const row of g.SEMANTIC_EXAMPLES)
  assert(
    old.has(g.plainKey(row.text)) || authored.has(g.plainKey(row.text)),
    "An unapproved evaluation utterance entered recognition: " + row.text,
  );
const unique = g.SEMANTIC_EXAMPLES.map((r) => g.plainKey(r.text));
assert.equal(new Set(unique).size, unique.length);
const notes = {
  where_meridian:
    "Source correction: engineering/calibration facilities; no research-site claim.",
  massachusetts_facilities:
    "Source correction: engineering/calibration; no complete directory or new site.",
  who_signed:
    "Filing J. Kell and directory Julian Kell are presented as separate records; no proven identity/knowledge inference.",
  who_el_in:
    "E. Lin / Evelyn Lin uses approved 05/06 identity mapping; no evidence of later message receipt.",
  what_is_adaptive:
    "NE-107 stays behind dependency review; only already permitted NE-103 may be linked earlier.",
  funny_smart: "Reuses 06 dispatcher, tone, humor cooldown and gravity rules.",
  unknown_code:
    "Known 0417/BRIDGE identifiers reuse 08 recovery-aware handler; generic placeholders get a limitation.",
  report_send:
    "New ordinary requests create preview; SEND REPORT separately submits. Exact 08 REPORT DISCREPANCY compatibility remains explicit guarded submission.",
  give_hint:
    "Existing observation prerequisites; never a solution from merely opening two documents.",
  talk_plain:
    "Explicit plain explanation; no persistent depth UI in this scope.",
  joke_reaction: "Acknowledgement only; never answers a pending final choice.",
  which_one:
    "Bounded person/service clarification; no guessed building assignment.",
  annex_closed_why: "Public consolidation context only; no private motive.",
  monitor_location: "No ward, patient or installation address invented.",
  equipment_list: "No per-device inventory invented.",
  people_vs_place:
    "Work role does not establish building or private relationship.",
};
const mapSource = (source) =>
  g.FILES.find((f) => f.id === source || f.path === source)?.id ??
  (/^(?:INFO|LOG) 00[1-8]$|^STATUS$/.test(source)
    ? source
    : source.startsWith("dynamic:")
      ? "bounded previous permitted source"
      : "UNRESOLVED: " + source);
const rows = g.PLAIN_FAMILIES.map((f) => ({
  id: f.id,
  intent: f.intent,
  gate: f.gate,
  sources: f.sources.map(mapSource),
  offer: f.offer,
  note:
    notes[f.id.replace("ne12_", "")] ??
    "Authored plain/more anchors; original sources and existing authority reducer retained.",
}));
const overlaps = [...authored].filter((t) => old.has(t));
let md =
  "# Implementation 09 — source and route mapping\n\nAll seven author files were read; originals below are unchanged. Scenario v1.0 sources remain controlling. No held-out or journey utterance was added as a recognition reference.\n\n";
md += `66 families / 396 recognition examples resolve to ${new Set(rows.map((r) => r.intent)).size} canonical meanings, including ${new Set(rows.filter((r) => r.intent.startsWith("q_plain_")).map((r) => r.intent)).size} new distinct meanings. ${overlaps.length} normalized examples overlap the captured 08 references; each has one canonical target. The supplied 17-collision list is a subset measured against its earlier v1.1 inventory. Catalogue v5 has ${g.SEMANTIC_EXAMPLES.length} unique references.\n\n`;
md +=
  "| Author family | Canonical route | Minimum gate | Existing sources | Permitted offer | Integration / source review |\n|---|---|---|---|---|---|\n";
for (const r of rows)
  md += `| ${r.id} | ${r.intent} | ${r.gate} | ${r.sources.join("<br>")} | ${r.offer ?? "none"} | ${r.note} |\n`;
md +=
  "\n## Text fidelity and editorial exceptions\n\nThe generated author-pack module retains all 66 original plain anchors, deeper anchors, 396 recognition examples, gates and source pointers. Public work profiles and original technical records are never rewritten. The runtime uses sourced Massachusetts wording instead of promoting “research facilities” to established site canon. It treats J. Kell / Julian Kell cautiously. Editorial instructions in give_hint, talk_plain, which_one, joke_reaction and report_send deeper fields are executed as policy rather than printed as dialogue. Context-dependent lines use actual encountered sources; 06 humor remains in its established dispatcher. New summaries and uncertainty statements derive only from these records.\n\n## Remaining author review / content gaps\n\nNo complete equipment inventory, serial-to-site directory, installation ward, current employee location, private friendship, proof of complicity, definitive identifier identity, phone-ringing receipt, or complete building directory exists in permitted public sources. Worcester proposals are not promoted to operational facilities. NE-107 remains inaccessible until its actual scope is released. A report receipt is not a clinical summary. Private experience and neural intent remain uncertain; summaries cannot grant treatment authority.\n\n## Original file SHA-256\n\n";
for (const [name, hash] of Object.entries(hashes))
  md += `- ${name}: \`${hash}\`\n`;
await writeFile("docs/IMPLEMENTATION_09_SOURCE_MAP.md", md);
await writeFile(
  "docs/IMPLEMENTATION_09_IMPORT_AUDIT.json",
  JSON.stringify(
    {
      hashes,
      families: 66,
      examples: 396,
      canonicalMeanings: new Set(rows.map((r) => r.intent)).size,
      references: g.SEMANTIC_EXAMPLES.length,
      overlapCount: overlaps.length,
      overlaps,
      rows,
      unresolved: rows.filter((r) =>
        r.sources.some((s) => s.startsWith("UNRESOLVED")),
      ),
    },
    null,
    2,
  ) + "\n",
);
console.log(
  JSON.stringify({
    families: 66,
    references: g.SEMANTIC_EXAMPLES.length,
    overlaps: overlaps.length,
    unresolved: rows.filter((r) =>
      r.sources.some((s) => s.startsWith("UNRESOLVED")),
    ),
  }),
);
