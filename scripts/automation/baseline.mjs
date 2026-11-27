// Deterministic inventory and engine replay, never a substitute for browser play.
import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, relative } from 'node:path';
import { createHash } from 'node:crypto';
import { build } from 'esbuild';
import { save, root } from './orchestrator.mjs';
const sha = data => createHash('sha256').update(data).digest('hex');
function walk(dir) {
  return readdirSync(resolve(root, dir)).flatMap(name => {
    const p = `${dir}/${name}`;
    return statSync(resolve(root, p)).isDirectory() ? walk(p) : [p];
  });
}
const groups = ['docs', 'src', 'scripts', 'tests', 'public'].map(dir => ({ directory: dir, files: walk(dir) }));
const inventory = groups.map(g => ({ directory: g.directory, count: g.files.length, files: g.files.map(file => {
  const bytes = readFileSync(resolve(root, file));
  const text = /\.(md|ts|mjs|json|html|css)$/.test(file) && bytes.length < 2000000 ? bytes.toString('utf8') : '';
  return { path: file, bytes: bytes.length, sha256: sha(bytes), ...(file.endsWith('.md') ? { headings: text.split(/\r?\n/).filter(l => /^#{1,3} /.test(l)) } : {}) };
}) }));
save('reports/repository-inventory.json', inventory);
const canon = inventory.flatMap(g => g.files).filter(f => f.path.startsWith('docs/narrative/') || f.path.startsWith('docs/author-handoffs/') || /CREATIVE|GAMEPLAY|NERVE_ENDING/.test(f.path));
save('reports/canon-inventory.json', { authorityIndex: 'docs/narrative/README.md', controllingScenario: 'docs/narrative/NERVE_ENDING_PLAYABLE_SCENARIO_SPEC_v1_0.md', establishedCharacters: 'docs/narrative/NERVE_ENDING_MOTHER_ANNA_CANON_v0_3.md', sources: canon, note: 'Inventory and source status are distinct from ratification. Existing author-handoffs and uncommitted code form the tested working-tree baseline.' });
await build({ stdin: { contents: [
  "export * from './src/app/core/engine/game';",
  "export * from './src/app/core/engine/scenario/scenario-playthroughs';",
  "export * from './src/app/core/persistence/saves';",
].join('\n'), resolveDir: root }, bundle: true, platform: 'node', format: 'esm', outfile: resolve(root, 'tmp/automation/baseline-runtime.mjs') });
const g = await import(new URL('../../tmp/automation/baseline-runtime.mjs', import.meta.url));
const scenarios = {
  'curious-offline': ['HELP', 'Who are you?', 'What does Meridian do?', 'Who worked here?', 'STATUS', 'Why does 006 say active?', 'Was this shut down years ago?', 'What should I look at?', 'Show me the closure list', 'INFO 006', 'These two records disagree', 'Why is it still alive?', 'What do you mean?', 'Show me the actual source', 'Where do the warnings end up?', 'Compare the notification sources', 'Could someone investigate this?', 'No, not yet', 'What should I do next?', 'I think Anna is trapped inside you', 'Can you just switch everything off?'],
  'supported-public-comparison': ['STATUS', 'OPEN Closure list', 'INFO 006', 'What should I do next?', 'YES', 'What did that establish?', 'TRACE NOTIFICATIONS', 'Compare the notification sources', 'What should I do next?', 'Report the discrepancy', 'NO', 'What should I do next?'],
  ...g.SCENARIO_PATHS,
};
const results = [];
for (const [name, inputs] of Object.entries(scenarios)) {
  let state = g.newGame('2003-11-06T02:14:00Z', `BASELINE-${name}`);
  const turns = [];
  for (const input of inputs) {
    const before = [...state.scenario.events];
    const r = g.runInput(state, input);
    state = g.decodeSave(JSON.stringify(r.state)).state;
    turns.push({ input, code: r.output.code, lines: r.output.lines, links: r.output.links, eventsAdded: state.scenario.events.filter(x => !before.includes(x)), pendingChoice: state.scenario.pendingChoice ?? null, pendingReadOnlyOffer: state.scenario.pendingReadOnlyOffer ?? null, outcome: state.scenario.outcome ?? null });
  }
  results.push({ name, assisted: true, interface: 'direct engine with save/reload every turn', optionalModel: false, browserPlaythrough: false, finalEvents: state.scenario.events, outcome: state.scenario.outcome ?? null, turns });
}
save('playthroughs/baseline-engine.json', results);
const md = ['# Checkpoint 00 — assisted engine baseline', '', 'Actual direct engine inputs/replies, optional model off; save/reload every turn. NOT browser gameplay or blind testing.', ''];
for (const result of results) {
  md.push(`## ${result.name}`, '');
  for (const turn of result.turns) md.push(`### > ${turn.input}`, '', '```text', ...turn.lines, '```', '', `Events added: ${turn.eventsAdded.join(', ') || 'none'}. Result: ${turn.code}.`, '');
}
writeFileSync(resolve(root, 'automation/playthroughs/baseline-engine.md'), md.join('\n'));
console.log(JSON.stringify({ inventories: inventory.map(g => ({ directory: g.directory, files: g.count })), canonSources: canon.length, scenarios: results.map(r => ({ name: r.name, turns: r.turns.length, events: r.finalEvents.length, outcome: r.outcome })) }, null, 2));
