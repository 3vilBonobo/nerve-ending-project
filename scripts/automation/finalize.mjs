// Final checkpoint bookkeeping only. Does not restart agents or advance a stage.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { save, snapshot, root } from './orchestrator.mjs';
const read = name => JSON.parse(readFileSync(resolve(root, 'automation', name), 'utf8'));
const state = read('state.json');
if (!state.terminal || state.status !== 'BLOCKED' || state.launches !== 1) throw new Error('Finalize only the observed stopped checkpoint.');
const baseline = read('checkpoints/00-baseline.json'), current = snapshot();
const changed = Object.keys({ ...baseline.manifest, ...current.manifest }).filter(f => baseline.manifest[f] !== current.manifest[f]);
const walk = dir => readdirSync(resolve(root, dir)).flatMap(name => statSync(resolve(root, dir, name)).isDirectory() ? walk(`${dir}/${name}`) : [`${dir}/${name}`]);
save('reports/preservation.json', { result: changed.length ? 'REVIEW' : 'PASS', changedOutsideAutomationSinceSnapshot: changed, automationFiles: [...walk('automation'), ...walk('scripts/automation'), 'AGENTS.md'], modifiedExistingFilesByThisCheckpoint: ['package.json'], note: 'Baseline was captured after additive package scripts; its existing user script changes were preserved. No source, narrative, fixture or public asset changed during diagnosis.' });
state.elapsedMs = Date.now() - Date.parse(state.startedAt);
state.completedTasks.push('six-turn actual assisted browser baseline; journal/keyboard/console checks', 'checkpoint report and integrity verification');
state.pendingTasks = ['successful bounded structured CLI execution after owner-authorized permission resolution'];
state.knownLimitations = state.knownLimitations.filter(x => !x.startsWith('Browser Use cannot reach'));
state.knownLimitations.push('Initial 127.0.0.1 preview timeout resolved using owner-provided localhost:4200', 'Full browser ending, mobile and blind tests not performed', 'Configured economy model execution not verified: CLI fails before inference');
state.nextAuthorizedAction = 'Owner permission resolution and explicit authorization to complete failed probe in checkpoint 00; no automatic retry or checkpoint 01.';
state.remainingBudget = { launches: 7, cycles: 3, fullPlaythroughs: 2, measuredWallMs: Math.max(0, 5400000 - state.elapsedMs), note: 'Initial pre-initialization inspection time unmetered; measured wall remaining is an upper bound.' };
state.updatedAt = new Date().toISOString();
state.sessions[0].args.splice(state.sessions[0].args.indexOf('-o') + 1, 0, resolve(root, 'automation/reports/00-01-result.json'));
save('state.json', state); save('checkpoints/00.json', state);
const gates = read('evaluation/checkpoint-00.json');
for (const gate of gates.gates) {
  if (gate.id === 'browser-baseline') Object.assign(gate, { result: 'PASS', evidence: 'playthroughs/baseline-browser.md: six real browser turns at owner-provided localhost:4200; assisted, optional model off' });
  if (gate.id === 'cli-probe') Object.assign(gate, { result: 'BLOCKED', evidence: 'One launch, exit 1; failed in-process app-server client initialization: Access is denied (os error 5)' });
  if (gate.id === 'termination') Object.assign(gate, { result: 'PASS', evidence: 'Actual game:resume printed STOP with launch count unchanged; direct checkpoint=01 rejected; 5 safety tests pass' });
}
save('evaluation/checkpoint-00.json', gates);
const failures = read('reports/failures.json');
const browser = failures.find(x => x.id === 'F00-08');
Object.assign(browser, { status: 'PARTIALLY_RESOLVED', observed: 'Owner-provided localhost:4200 supported actual assisted browser baseline; blind workspace isolation remains unavailable', cause: 'Original alternate loopback preview timed out; no verified blind tool/workspace boundary' });
save('reports/failures.json', failures);
const reportPath = resolve(root, 'automation/reports/checkpoint-00.md');
const duration = `${Math.floor(state.elapsedMs / 60000)} minutes ${Math.floor(state.elapsedMs / 1000) % 60} seconds (${state.elapsedMs} ms)`;
writeFileSync(reportPath, readFileSync(reportPath, 'utf8').replace('__DURATION__', duration).replace('__PRESERVATION__', changed.length ? `REVIEW: ${changed.join(', ')}` : 'PASS — existing source/docs/fixtures/public assets unchanged against the saved SHA-256 manifest'));
console.log(JSON.stringify({ status: state.status, duration, preservation: changed, launches: state.launches, pending: state.pendingTasks }, null, 2));
