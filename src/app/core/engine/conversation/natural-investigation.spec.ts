import { describe, expect, it } from 'vitest';
import { newGame, runInput } from '../game';
import { decodeSave } from '../../persistence/saves';
import { SCENARIO_PATHS, SCENARIO_SIGNED_PATH } from '../scenario/scenario-playthroughs';

const reload = (s: ReturnType<typeof newGame>) => decodeSave(JSON.stringify(s)).state;
const play = (steps: readonly string[], state = newGame()) => steps.reduce((s, input) => reload(runInput(s, input).state), state);
const sources = ['STATUS', 'OPEN Closure list'];
const words = (r: ReturnType<typeof runInput>) => r.output.lines.join(' ');
const fallback = /dont have a verified record|NO MATCH|not recognised/i;

describe('Milestone 1 natural investigation', () => {
  it.each(['What should I look at?', 'Where should I look next?', 'How do I get started?', 'What can I investigate next?'])('offers useful guidance without unseen conclusions: %s', input => {
    const r = runInput(newGame(), input);
    expect(words(r)).not.toMatch(fallback);
    expect(words(r)).toMatch(/records|company|staff|services/i);
    expect(words(r)).not.toMatch(/Anna|patient|N4-17|Helen Marsh|neural-regulation injury/);
    expect(r.state.scenario!.events).toEqual([]);
    expect(r.state.permissions).toEqual([]);
  });
  it('guides using the actually missing source rather than declaring the conclusion', () => {
    const s = play(['OPEN Closure list']);
    const r = runInput(s, 'What should I look at?');
    expect(words(r)).toMatch(/STATUS|INFO 006|service (?:registry|observation)/i);
    expect(r.state.scenario!.events).toEqual([]);
    expect(r.state.scenario!.liveService006Observed).toBe(false);
  });
  it('keeps a repeated hint relevant after only one of the comparison sources was read', () => {
    const s = play(['What should I look at?', 'OPEN Closure list']);
    const r = runInput(s, 'What should I look at?');
    expect(words(r)).toMatch(/STATUS|INFO 006/);
    expect(r.state.scenario!.events).toEqual([]);
    expect(r.state.scenario!.liveService006Observed).toBe(false);
  });
  it('responds to the notification discrepancy with the current sources rather than the already-reviewed closure', () => {
    const s = play([...sources, 'yes', 'LOG 006', 'OPEN maintenance']);
    const r = runInput(s, 'These two records disagree');
    expect(words(r)).toMatch(/desk|phone|destination/);
    expect(r.output.links.map(l => l.fileId)).toEqual(['call', 'maintenance']);
    expect(r.state.scenario!.events).toEqual(['closure-compared']);
    expect(runInput(reload(r.state), 'yes').state.scenario!.events).toEqual(['closure-compared', 'notifications-traced']);
  });
  it.each(['Who worked here?', 'Who used to work here?'])('offers the public work directory: %s', input => {
    const r = runInput(newGame(), input);
    expect(words(r)).not.toMatch(fallback);
    expect(r.output.links.map(l => l.fileId)).toContain('work-directory');
    expect(r.state.scenario!.events).toEqual([]);
  });
  it.each(['These two records disagree', 'That does not add up', 'The dates do not line up', 'Something is inconsistent here'])('acknowledges an observation and offers a source comparison: %s', input => {
    const s = play(sources), r = runInput(s, input);
    expect(words(r)).not.toMatch(fallback);
    expect(words(r)).toMatch(/closure|filing/i);
    expect(words(r)).toMatch(/running|observation/i);
    expect(r.state.scenario!.events).toEqual([]);
    expect(r.state.scenario!.pendingReadOnlyOffer).toBe('closure-comparison');
    expect(runInput(reload(r.state), 'yes').state.scenario!.events).toEqual(['closure-compared']);
  });
  it('does not invent an observed discrepancy in a fresh session', () => {
    const r = runInput(newGame(), 'These two records disagree');
    expect(words(r)).toMatch(/which|source|records/i);
    expect(r.state.scenario!.events).toEqual([]);
    expect(r.state.scenario!.observations ?? []).toEqual([]);
  });
  it.each(['No, not yet', 'Maybe later', 'Not right now', 'I want to keep reading'])('declines a comparison without trapping the investigation: %s', input => {
    const s = play(sources), r = runInput(s, input);
    expect(words(r)).not.toMatch(fallback);
    expect(r.state.scenario!.pendingReadOnlyOffer).toBeUndefined();
    expect(r.state.scenario!.events).toEqual([]);
    expect(r.state.scenario!.observations).toEqual(s.scenario!.observations);
    const restored = reload(r.state);
    expect(runInput(restored, 'YES').state.scenario!.events).toEqual([]);
    expect(runInput(restored, 'Compare the closure records').state.scenario!.events).toEqual(['closure-compared']);
  });
  it('does not infer malicious intent from an unsupported deduction', () => {
    const s = play(sources), r = runInput(s, 'So Kell must be lying');
    expect(words(r)).not.toMatch(fallback);
    expect(words(r)).toMatch(/does not (?:prove|establish)|not established|cannot establish/i);
    expect(r.state.scenario!.events).toEqual([]);
    expect(r.state.permissions).toEqual(s.permissions);
  });
  it('recovers the early investigation through observations, interruption, refusal and deliberate acceptance', () => {
    let s = play([...sources, 'These two records disagree', 'Where is Meridian?', 'No, not yet']);
    s = play(['What should I look at?', 'yes'], s);
    expect(s.scenario!.events).toEqual(['closure-compared']);
    s = play(['LOG 006', 'OPEN maintenance', 'Compare the notification sources'], s);
    expect(s.scenario!.events).toEqual(['closure-compared', 'notifications-traced']);
    expect(s.scenario!.pendingChoice).toBeUndefined();
    expect(s.scenario!.events).not.toContain('audit-accepted');
  });
  it.each(['Could someone investigate this?', 'Can somebody investigate these records?'])('explains an available referral without submitting one: %s', input => {
    const s = play([...sources, 'yes', 'LOG 006', 'OPEN maintenance', 'yes']);
    const r = runInput(s, input);
    expect(words(r)).not.toMatch(fallback);
    expect(words(r)).toMatch(/report|refer/i);
    expect(r.state.scenario!.events).toEqual(s.scenario!.events);
    expect(r.state.scenario!.pendingChoice).toBeUndefined();
    expect(r.state.permissions).toEqual(s.permissions);
  });
  it('keeps an investigation-help question grounded in available early records', () => {
    const r = runInput(newGame(), 'Could someone investigate this?');
    expect(words(r)).not.toMatch(fallback);
    expect(words(r)).not.toMatch(/Anna|Marsh|patient|N4-17/);
    expect(r.state.scenario!.events).toEqual([]);
    expect(r.state.permissions).toEqual([]);
  });
  it.each(['If these two records disagree, compare them', 'You said "compare the closure records"', 'Do not compare the closure records', 'Should I compare those records?'])('keeps discussion and refusal separate from action: %s', input => {
    expect(runInput(play(sources), input).state.scenario!.events).toEqual([]);
  });
  it.each(Object.entries(SCENARIO_PATHS))('preserves the %s ending with guidance/refusal interruptions', (ending, steps) => {
    const s = play(steps.flatMap(input => [input, 'What should I look at?']));
    expect(s.scenario!.outcome).toBe(ending);
  });
  it('keeps final preview and the later MOTHER question outside public-offer refusal', () => {
    const before = play([...SCENARIO_SIGNED_PATH, 'SUBMIT SEPARATION WITNESS']);
    const r = runInput(before, 'No, not yet');
    expect(r.state.scenario!.outcome).toBeUndefined();
    expect(runInput(r.state, 'yes').state.scenario!.outcome).toBeUndefined();
  });
});
