import { readFileSync, writeFileSync, mkdirSync, existsSync, renameSync, openSync, closeSync, unlinkSync } from 'node:fs';
import { resolve, relative } from 'node:path';
import { createHash } from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const root = resolve(fileURLToPath(new URL('../..', import.meta.url)));
const path = name => resolve(root, 'automation', name);
const read = name => JSON.parse(readFileSync(path(name), 'utf8'));
export function save(name, value) {
  const target = path(name); mkdirSync(resolve(target, '..'), { recursive: true });
  writeFileSync(target + '.tmp', JSON.stringify(value, null, 2) + '\n'); renameSync(target + '.tmp', target);
}
const hash = value => createHash('sha256').update(value).digest('hex');
const git = args => {
  const r = spawnSync('git', args, { cwd: root, encoding: 'utf8', windowsHide: true });
  if (r.status !== 0) throw new Error(`Git inspection failed: ${r.stderr}`);
  return r.stdout;
};
export function snapshot() {
  const files = git(['ls-files', '-co', '--exclude-standard', '-z']).split('\0').filter(Boolean);
  const manifest = {};
  for (const file of [...new Set(files)].sort()) {
    if (file.startsWith('automation/') || file.startsWith('scripts/automation/') || file === 'AGENTS.md') continue;
    const p = resolve(root, file);
    manifest[file] = existsSync(p) ? hash(readFileSync(p)) : 'DELETED';
  }
  return { at: new Date().toISOString(), status: git(['status', '--porcelain=v1']), manifest };
}
export function validateConfig(c) {
  if (c.authorizedCheckpoint !== '00') throw new Error('Only checkpoint 00 is implemented and authorized.');
  for (const [key, limit] of Object.entries({ maxLaunches: 8, maxCycles: 3, maxFullPlaythroughs: 2, sessionTimeoutMs: 900000, totalWallMs: 5400000, maxEconomyToStandardRetries: 1 })) {
    const n = c.budgets[key]; if (!Number.isInteger(n) || n < 0 || n > limit) throw new Error(`Invalid budget ${key}`);
  }
  if (c.tiers.escalation.enabled || c.permissions.sandbox !== 'read-only' || c.permissions.approvalPolicy !== 'never' || c.permissions.auth !== 'chatgpt' || c.permissions.apiKeys !== false) throw new Error('Unsupported permissions/authentication.');
  for (const tier of ['economy', 'standard']) {
    if (!['gpt-6-luna', 'gpt-6.1-sol'].includes(c.tiers[tier].model) || !['low', 'medium'].includes(c.tiers[tier].reasoning)) throw new Error('Unapproved model/effort.');
  }
  // Fixed checkpoint-00 task, independent of fictional content or agent output.
  if (c.plan.length !== 1 || c.plan[0].id !== 'bounded-probe' || c.plan[0].tier !== 'economy') throw new Error('Unexpected checkpoint plan.');
}
export function stopReason(c, s, now = Date.now()) {
  if (s.checkpoint !== c.authorizedCheckpoint) return 'Unauthorized checkpoint';
  if (s.terminal) return s.stopReason || 'Mandatory checkpoint stop';
  if (s.launches >= c.budgets.maxLaunches) return 'Launch budget exhausted';
  const wall = s.startedAt ? now - Date.parse(s.startedAt) : 0;
  if (Math.max(wall, s.elapsedMs + (s.activeSince ? now - Date.parse(s.activeSince) : 0)) >= c.budgets.totalWallMs) return 'Wall-clock budget exhausted';
  if (s.cycles >= c.budgets.maxCycles && s.cycles > 0) return 'Cycle budget exhausted';
  if (s.fullPlaythroughs > c.budgets.maxFullPlaythroughs) return 'Playthrough budget exhausted';
  if (s.noImprovementCycles >= 2) return 'Two cycles without improvement';
}
export function validateResult(r) {
  if (!r || !['ok', 'failed'].includes(r.status) || typeof r.summary !== 'string' || !Array.isArray(r.findings) || r.findings.some(x => typeof x !== 'string') || Object.keys(r).sort().join() !== 'findings,status,summary') throw new Error('Agent result schema invalid');
  return r;
}
export function classifyFailure(text) {
  if (/usage.limit|rate.limit|quota|429|credits.exhausted/i.test(text)) return 'usage-limit';
  if (/not.logged.in|authentication.failed|unauthorized|401/i.test(text)) return 'authentication';
  if (/access.is.denied|permission.denied|os error 5|elevat/i.test(text)) return 'permissions';
  if (/timed?.out|timeout/i.test(text)) return 'timeout';
  return 'execution';
}
function account(s) {
  if (s.activeSince) s.elapsedMs += Math.max(0, Date.now() - Date.parse(s.activeSince));
  if (s.startedAt) s.elapsedMs = Math.max(s.elapsedMs, Date.now() - Date.parse(s.startedAt));
  s.activeSince = null; s.updatedAt = new Date().toISOString();
}
function finish(s, status, reason) {
  account(s); Object.assign(s, { status, terminal: true, stopReason: reason, nextAuthorizedAction: 'Read checkpoint report; owner authorization required for any next stage.' });
  save('state.json', s); save('checkpoints/00.json', s);
}
function init() {
  if (existsSync(path('state.json'))) throw new Error('State already exists; use status or resume.');
  save('checkpoints/00-baseline.json', snapshot());
  save('state.json', { version: 1, checkpoint: '00', status: 'IN_PROGRESS', terminal: false, startedAt: new Date().toISOString(), elapsedMs: 0, activeSince: null, launches: 0, cycles: 0, fullPlaythroughs: 0, noImprovementCycles: 0, sessions: [], completedTasks: ['repository/tooling inspection'], pendingTasks: ['baseline browser gameplay', 'baseline automated validation', 'bounded CLI probe', 'checkpoint report'], canonVersion: 'scenario-1.0 / established-v0.3', latestSuccessfulValidation: null, outstandingFailures: [], repairAttempts: [], knownLimitations: ['No verified blind workspace/browser isolation'], nextAuthorizedAction: 'Complete checkpoint 00 only' });
}
async function evolve(c, s) {
  const checkpointArg = process.argv.find(a => a.startsWith('--checkpoint=')) ?? (process.env.npm_config_checkpoint ? `--checkpoint=${process.env.npm_config_checkpoint}` : undefined);
  if (checkpointArg && checkpointArg !== '--checkpoint=00') throw new Error('New checkpoints require owner authorization and implementation.');
  const reason = stopReason(c, s); if (reason) { console.log(`STOP: ${reason}`); return; }
  if (s.sessions.some(x => x.status === 'running')) {
    finish(s, 'PARTIAL', 'Interrupted session requires review; no automatic relaunch.'); return;
  }
  const baseline = read('checkpoints/00-baseline.json'); const current = snapshot();
  const changed = Object.keys({ ...baseline.manifest, ...current.manifest }).filter(f => baseline.manifest[f] !== current.manifest[f]);
  if (changed.length) { save('reports/external-changes.json', changed); finish(s, 'PARTIAL', 'Repository changed outside automation; review external-changes.json before a new authorization.'); return; }
  const auth = spawnSync('codex', ['login', 'status'], { cwd: root, encoding: 'utf8', windowsHide: true });
  if (auth.status !== 0 || !/Logged in using ChatGPT/i.test(auth.stdout + auth.stderr)) { finish(s, 'BLOCKED', 'ChatGPT authentication could not be verified'); return; }
  const task = c.plan[0], tier = c.tiers[task.tier];
  const id = `00-${String(s.launches + 1).padStart(2, '0')}`;
  const output = path(`reports/${id}-result.json`), log = path(`reports/${id}-events.jsonl`);
  mkdirSync(resolve(output, '..'), { recursive: true });
  const args = ['exec', '--ephemeral', '--json', '--color', 'never', '--sandbox', 'read-only', '-c', 'approval_policy="never"', '-c', 'forced_login_method="chatgpt"', '-m', tier.model, '-c', `model_reasoning_effort="${tier.reasoning}"`, '--output-schema', path('evaluation/result.schema.json'), '-o', output, '-'];
  account(s); s.launches++; s.activeSince = new Date().toISOString();
  const session = { id, role: task.role, ...tier, status: 'running', startedAt: s.activeSince, args, usage: null };
  s.sessions.push(session); save('state.json', s);
  const child = spawn('codex', args, { cwd: root, windowsHide: true, stdio: ['pipe', 'pipe', 'pipe'] });
  let stdout = '', stderr = '', timedOut = false, interrupted = false;
  const kill = () => {
    if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(child.pid), '/t', '/f'], { windowsHide: true });
    else child.kill('SIGTERM');
  };
  const timer = setTimeout(() => { timedOut = true; kill(); }, Math.min(c.budgets.sessionTimeoutMs, c.budgets.totalWallMs - s.elapsedMs));
  const interrupt = () => { interrupted = true; kill(); };
  process.once('SIGINT', interrupt); process.once('SIGTERM', interrupt);
  child.stdout.on('data', b => { stdout += b; writeFileSync(log, stdout); });
  child.stderr.on('data', b => { stderr += b; writeFileSync(path(`reports/${id}-stderr.txt`), stderr); });
  const code = await new Promise(resolveCode => { child.once('error', e => { stderr += e.message; resolveCode(-1); }); child.once('close', resolveCode); child.stdin.on('error', () => {}); child.stdin.end(task.prompt); });
  clearTimeout(timer); process.removeListener('SIGINT', interrupt); process.removeListener('SIGTERM', interrupt);
  account(s); session.endedAt = new Date().toISOString(); session.exitCode = code;
  for (const line of stdout.split('\n')) { try { const e = JSON.parse(line); if (e.type === 'turn.completed') session.usage = e.usage ?? null; } catch {} }
  let failure = timedOut ? 'timeout' : interrupted ? 'interrupted' : code !== 0 ? classifyFailure(stderr + stdout) : null;
  try { if (!failure) { const r = validateResult(JSON.parse(readFileSync(output, 'utf8'))); if (r.status !== 'ok') failure = 'agent-reported-failure'; } } catch (e) { failure = `invalid-result: ${e.message}`; }
  session.status = failure ? 'failed' : 'completed'; session.failure = failure;
  if (failure) { finish(s, 'BLOCKED', `Bounded CLI probe stopped: ${failure}. No retry or escalation performed.`); return; }
  s.completedTasks.push('bounded structured CLI probe');
  s.pendingTasks = s.pendingTasks.filter(x => x !== 'bounded CLI probe');
  // A real model result proves protocol operation, never gameplay acceptance.
  finish(s, s.pendingTasks.length ? 'PARTIAL' : 'PASSED', 'Mandatory checkpoint 00 termination; no automatic transition to 01.');
}
async function main() {
  const command = process.argv[2] ?? 'status'; const c = read('config.json'); validateConfig(c);
  if (c.suspended && ['evolve', 'resume'].includes(command)) { console.log('SUSPENDED: independent CLI execution superseded. Continue through the current Codex session; read gameplay-development.md.'); return; }
  if (command === 'init') return init();
  if (command === 'dry-run') { console.log(JSON.stringify({ checkpoint: c.authorizedCheckpoint, plan: c.plan.map(t => ({ id: t.id, role: t.role, ...c.tiers[t.tier] })), permissions: c.permissions, budgets: c.budgets, launchesNow: 0, note: 'Only a bounded protocol probe is automated at checkpoint 00; gameplay and assessment are separately recorded.' }, null, 2)); return; }
  if (!existsSync(path('state.json'))) throw new Error('Run init first.');
  const s = read('state.json');
  if (command === 'status') { console.log(JSON.stringify(s, null, 2)); return; }
  if (command === 'report') { console.log(readFileSync(path('reports/checkpoint-00.md'), 'utf8')); return; }
  if (command === 'playtest') { console.log('Assisted browser protocol: automation/playthroughs/README.md. No simulated browser pass is generated.'); return; }
  if (!['evolve', 'resume'].includes(command)) throw new Error('Unknown command');
  let lock;
  try { lock = openSync(path('run.lock'), 'wx'); } catch { throw new Error('Automation locked. Confirm no live runner before removing a stale lock.'); }
  try { await evolve(c, s); } finally { closeSync(lock); unlinkSync(path('run.lock')); }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch(e => { console.error(e.message); process.exitCode = 1; });
