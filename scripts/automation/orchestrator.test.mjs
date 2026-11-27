import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validateConfig, validateResult, stopReason, classifyFailure } from './orchestrator.mjs';
const c = JSON.parse(readFileSync(new URL('../../automation/config.json', import.meta.url)));
const state = () => ({ checkpoint: '00', terminal: false, elapsedMs: 0, launches: 0, cycles: 0, fullPlaythroughs: 0, noImprovementCycles: 0 });
test('hard budgets, checkpoint boundary and disabled premium tier', () => {
  validateConfig(c);
  for (const mutate of [x => x.budgets.maxLaunches = 9, x => x.tiers.escalation.enabled = true, x => x.tiers.economy.reasoning = 'xhigh', x => x.permissions.sandbox = 'danger-full-access', x => x.authorizedCheckpoint = '01']) {
    const copy = structuredClone(c); mutate(copy); assert.throws(() => validateConfig(copy));
  }
});
test('persisted terminal state can never start another checkpoint', () => {
  assert.equal(stopReason(c, { ...state(), terminal: true, stopReason: 'Mandatory checkpoint stop' }), 'Mandatory checkpoint stop');
  assert.equal(stopReason(c, { ...state(), checkpoint: '01' }), 'Unauthorized checkpoint');
});
test('launch, time and no-improvement stopping gates', () => {
  assert.equal(stopReason(c, state()), undefined);
  assert.match(stopReason(c, { ...state(), launches: 8 }), /Launch/);
  assert.match(stopReason(c, { ...state(), elapsedMs: 5400000 }), /Wall-clock/);
  assert.match(stopReason(c, { ...state(), activeSince: new Date(0).toISOString() }, 5400000), /Wall-clock/);
  assert.match(stopReason(c, { ...state(), noImprovementCycles: 2 }), /without improvement/);
  assert.match(stopReason(c, { ...state(), startedAt: new Date(0).toISOString() }, 5400000), /Wall-clock/);
});
test('output cannot promote itself or smuggle agent instructions into state', () => {
  validateResult({ status: 'ok', summary: 'bounded', findings: [] });
  for (const result of [{ status: 'PASSED', summary: '', findings: [] }, { status: 'ok', summary: '', findings: [], nextCheckpoint: '01' }, { status: 'ok', summary: '', findings: [{}] }]) assert.throws(() => validateResult(result));
});
test('exhaustion, permissions and authentication classify without retry', () => {
  assert.equal(classifyFailure('429 rate limit'), 'usage-limit');
  assert.equal(classifyFailure('authentication failed'), 'authentication');
  assert.equal(classifyFailure('Access is denied. (os error 5)'), 'permissions');
  assert.equal(classifyFailure('timeout'), 'timeout');
});
