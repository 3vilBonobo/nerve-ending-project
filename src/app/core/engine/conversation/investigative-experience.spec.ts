import { describe, expect, it } from 'vitest';
import { inspectFile, newGame, runInput } from '../game';
import { decodeSave } from '../../persistence/saves';
import { SCENARIO_REVIEW_PATH, SCENARIO_SIGNED_PATH, SCENARIO_PATHS } from '../scenario/scenario-playthroughs';

const play = (inputs: readonly string[], s = newGame()) => inputs.reduce((s, input) => decodeSave(JSON.stringify(runInput(s, input).state)).state, s);
const lines = (r: ReturnType<typeof runInput>) => r.output.lines.join(' ');
const clinical = () => play(SCENARIO_REVIEW_PATH.slice(0, 10));
const welfare = () => play(SCENARIO_REVIEW_PATH);

describe('Milestone 2 investigative experience', () => {
  it('answers the survival-versus-care deduction using the released consultation, without banter', () => {
    const s = clinical(), r = runInput(s, 'Is keeping her alive the same as helping her?');
    expect(s.scenario!.events).toContain('clinical-approved');
    expect(lines(r)).toMatch(/distress|harm/);
    expect(lines(r)).not.toMatch(/sign of certainty|INFO description|dont have a verified/);
    expect(r.output.links.map(l => l.fileId)).toContain('NE-105');
    expect(r.state.scenario!.events).toEqual(s.scenario!.events);
  });
  it('accepts a reasoned answer to MOTHER while retaining uncertainty and all authority boundaries', () => {
    const s = play(['yes'], welfare());
    expect(s.scenario!.motherQuestion).toBe('awaiting-answer');
    const r = runInput(s, 'You can preserve life without knowing whether she wants it');
    expect(r.state.scenario!.motherQuestion).toBe('answered');
    expect(lines(r)).toMatch(/interpretation|distinction/);
    expect(lines(r)).not.toMatch(/dont have a verified/);
    expect(r.state.scenario!.events).toEqual(s.scenario!.events);
    expect(r.state.permissions).toEqual(s.permissions);
    expect(r.state.scenario!.pendingChoice).toBeUndefined();
  });
  it('explains the available signal test without pretending a question performed it', () => {
    const s = welfare(), r = runInput(s, 'How can we test whether the signals mean anything?');
    expect(lines(r)).toMatch(/blind|control/i);
    expect(lines(r)).not.toMatch(/not available through|NO MORE|PLEASE LET ME GO/);
    expect(r.state.scenario!.events).toEqual(s.scenario!.events);
  });
  it('routes a deliberate independent-review request to the actual protocol rather than a staff biography', () => {
    const s = play(['Run blind controls'], welfare());
    const r = runInput(s, 'Can an independent doctor review the measurements?');
    expect(r.state.scenario!.events).toContain('translation-reviewed');
    expect(lines(r)).toMatch(/LITERAL WORDING: NOT CERTAIN/);
    expect(r.state.scenario!.pendingChoice).toBeUndefined();
  });
  it('answers consequences without treating the question as a signed risk comparison', () => {
    const s = welfare(), r = runInput(s, 'What happens to the other people if the reference is withdrawn?');
    expect(lines(r)).toMatch(/Mara|Tomas|Nadia/);
    expect(r.state.scenario!.events).toEqual(s.scenario!.events);
    expect(r.state.scenario!.events).not.toContain('packet-verified');
  });
  it('revises the success account only after the player has encountered contradictory evidence', () => {
    const s = clinical();
    const before = runInput(s, 'How do you define successful compensation?');
    expect(lines(before)).toMatch(/measurable function/);
    const seen = decodeSave(JSON.stringify(inspectFile(s, 'NE-105').state)).state;
    const challenged = runInput(seen, 'What did your definition of success leave out?');
    expect(lines(challenged)).toMatch(/distress|harm/);
    expect(lines(challenged)).toMatch(/excluded|left out|narrow/);
    expect(challenged.output.links.map(l => l.fileId)).toContain('NE-105');
    expect(challenged.state.scenario!.events).toEqual(s.scenario!.events);
    expect(challenged.state.permissions).toEqual(s.permissions);
  });
  it('answers an early evidence challenge without revealing what the service supports', () => {
    const s = play(['STATUS', 'OPEN Closure list', 'Show me those records together']);
    expect(s.scenario!.events).toEqual(['closure-compared']);
    const r = runInput(s, 'Why are you treating a closed service as normal?');
    expect(lines(r)).toMatch(/filing|closure/);
    expect(lines(r)).not.toMatch(/Anna|patient|MOTHER|NE-105|distress/);
    expect(r.state.scenario!.events).toEqual(s.scenario!.events);
    const followup = runInput(decodeSave(JSON.stringify(r.state)).state, 'Where do its warnings go?');
    expect(lines(followup)).toContain('SAVED DESTINATION: Night desk');
  });
  it.each(['Is keeping her alive the same as helping her?', 'How can we test whether the signals mean anything?', 'Can an independent doctor review the measurements?'])('does not release the hidden clinical case early: %s', input => {
    const r = runInput(newGame(), input);
    expect(lines(r)).not.toMatch(/NE-105|Anna Voss|N4-17|NO MORE|PLEASE LET ME GO/);
    expect(r.state.scenario!.events).toEqual([]);
  });
  it.each(Object.entries(SCENARIO_PATHS))('preserves the controlled %s outcome', (outcome, path) => {
    expect(play(path).scenario!.outcome).toBe(outcome);
  });
  it('keeps repeated authorized reviews brief without advancing state or losing their findings', () => {
    const s = clinical(), r = runInput(s, 'Ask the responsible reviewer to examine the sources');
    expect(lines(r).length).toBeLessThan(500);
    expect(lines(r)).toMatch(/Retained|retained/);
    expect(r.state.scenario!.events).toEqual(s.scenario!.events);
    const reviewed = play(['Review fallbacks'], s), repeated = runInput(reviewed, 'Review fallbacks');
    expect(lines(repeated).length).toBeLessThan(500);
    expect(lines(repeated)).toMatch(/2001|revalidation/);
    expect(repeated.state.scenario!.events).toEqual(reviewed.scenario!.events);
  });
  it('does not send the ready witness back to already completed acknowledgements', () => {
    const s = play(SCENARIO_SIGNED_PATH.slice(0, -1));
    const r = runInput(s, 'Who signed this?');
    expect(lines(r)).not.toContain('REQUEST READINESS REVIEW');
    expect(lines(r)).toContain('REVIEW RISKS');
    expect(r.state.scenario!.events).toEqual(s.scenario!.events);
  });
  it.each(Object.entries(SCENARIO_PATHS))('lets the %s consequences land before the closing voice', (outcome, path) => {
    const s = play(path.slice(0, -1)), r = runInput(s, path.at(-1)!);
    expect(lines(r)).toContain('11 NOV 2003 / 09:00');
    expect(r.output.lines.at(-1)).toBe(outcome === 'severance' ? 'I can no longer correct her. Her record is still here.' : 'The report is unchanged.');
    expect(r.state.scenario!.outcome).toBe(outcome);
  });
});
