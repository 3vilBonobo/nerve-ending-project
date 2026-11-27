import {describe, expect, it} from 'vitest';
import {inspectFile, newGame, runInput} from '../game';
import {decodeSave} from '../../persistence/saves';
import {SCENARIO_REVIEW_PATH} from '../scenario/scenario-playthroughs';

const play = (inputs: readonly string[]) => inputs.reduce((s,input) => decodeSave(JSON.stringify(runInput(s,input).state)).state, newGame());
const clinical = () => play(SCENARIO_REVIEW_PATH.slice(0,10));
const text = (r: ReturnType<typeof runInput>) => r.output.lines.join('\n');
describe('Milestone 3 competing explanations', () => {
  it('defends the taper fact proactively once, without making opening a record a procedure',()=> {
    const s=clinical(), r=inspectFile(s,'NE-105');
    expect(text(r)).toMatch(/What would replace/);
    expect(r.state.scenario!.events).toEqual(s.scenario!.events);
    expect(text(inspectFile(decodeSave(JSON.stringify(r.state)).state,'NE-105'))).not.toMatch(/What would replace/);
  });
  it('changes the contested explanation when blinded evidence and independent interpretation arrive',()=> {
    let s=runInput(clinical(),'TEST THE CASE FOR CONTINUING').state;
    const before=runInput(s,'Why are your answers changing?');
    expect(text(before)).toMatch(/still be instability/);
    expect(text(before)).not.toMatch(/NO MORE|PLEASE LET ME GO/);
    s=decodeSave(JSON.stringify(runInput(s,'TEST THE INSTABILITY EXPLANATION').state)).state;
    expect(s.scenario!.events).toContain('controls-observed');
    const after=runInput(s,'Why are your answers changing?');
    expect(text(after)).toMatch(/no longer a sufficient explanation/);
    expect(after.state.scenario!.events).toEqual(s.scenario!.events);
    s=runInput(s,'REQUEST INDEPENDENT REVIEW').state;
    expect(text(runInput(s,'Why are your answers changing?'))).toMatch(/cannot explain that away/);
    expect(s.scenario!.pendingChoice).toBeUndefined();
  });
  it('tests replacement against the actual copy, leaving the care contradiction open', () => {
    const r = runInput(clinical(), 'TEST THE CASE FOR REPLACEMENT');
    expect(text(r)).toMatch(/A copy exists/);
    expect(text(r)).toMatch(/failed\s+independent revalidation/);
    expect(r.state.scenario!.events).toContain('dependency-reviewed');
    expect(r.state.scenario!.events).not.toContain('welfare-compared');
    expect(r.state.scenario!.observations!.some(o=>o.sourceId==='NE-107')).toBe(true);
  });
  it('tests continuation against clinical counterevidence without interpreting neural words', () => {
    const s = clinical(), r = runInput(s, 'TEST THE CASE FOR CONTINUING');
    expect(text(r)).toMatch(/possible distress/);
    expect(text(r)).toMatch(/three controllers at Harbor Reach and Elm Vale/);
    expect(r.state.scenario!.events).toContain('welfare-compared');
    expect(r.state.scenario!.events).not.toContain('controls-observed');
    expect(text(r)).not.toMatch(/NO MORE|PLEASE LET ME GO/);
    expect(r.state.permissions).toEqual(s.permissions);
    expect(r.state.scenario!.pendingChoice).toBeUndefined();
  });
  it.each(['Do not test the case for continuing','What would test the case for replacement mean?'])('discusses without performing: %s', input => {
    const s=clinical(),r=runInput(s,input);
    expect(r.state.scenario!.events).toEqual(s.scenario!.events);
  });
  it.each(['TEST THE CASE FOR CONTINUING','TEST THE CASE FOR REPLACEMENT'])('keeps protected evidence private before release: %s', input=> {
    const r=runInput(newGame(),input);
    expect(text(r)).not.toMatch(/Anna Voss|NE-105|NE-107|distress/);
    expect(r.state.scenario!.events).toEqual([]);
  });
});
