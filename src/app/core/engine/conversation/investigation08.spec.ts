import { describe, expect, it } from 'vitest';
import { inspectFile, newGame, runInput } from '../game';
import { decodeSave } from '../../persistence/saves';
import { journalSections, journalSummary } from '../../investigation/investigation-journal';
import { SCENARIO_PATHS } from '../scenario/scenario-playthroughs';
const play = (steps: readonly string[]) => steps.reduce((s, input) => decodeSave(JSON.stringify(runInput(s, input).state)).state, newGame());
const sources = ['OPEN authorization', 'OPEN register', 'OPEN call', 'OPEN maintenance', 'LOG 006'];
const authority = (s: ReturnType<typeof newGame>) => [s.scenario!.pendingChoice, s.scenario!.outcome, s.permissions, s.operating];

describe('Implementation 08 playable investigation loop', () => {
  it.each(['YES', 'YES PLEASE', 'SHOW ME', 'INSPECT THEM TOGETHER', 'COMPARE THEM', 'Go ahead'])('accepts a saved read-only offer using %s', input => {
    const before = play([...sources, 'I AM BORED', 'What is Meridian?']);
    expect(before.scenario!.pendingReadOnlyOffer).toBe('closure-comparison');
    const r = runInput(before, input);
    expect(r.state.scenario!.events).toEqual(['closure-compared']);
    expect(r.state.scenario!.pendingReadOnlyOffer).toBe('notification-comparison');
    expect(r.output.lines.join(' ')).toContain('compare the notification records');
    expect(authority(r.state)).toEqual(authority(before));
    expect(r.output.links.map(l=>l.fileId)).toContain('authorization');
    expect(r.output.lines.join('\n')).toMatch(/running|RUNNING/);
    expect(inspectFile(r.state,'authorization').openFileId).toBe('authorization');
    expect(r.output.lines.join('\n')).not.toMatch(/patient|medical|clinical|Anna|MOTHER/);
  });
  it('declines one offer without consuming unrelated questions or closing the sources', () => {
    const before = play([...sources, 'GIVE ME A HINT', 'Who is Anna Voss?']);
    expect(before.scenario!.pendingReadOnlyOffer).toBe('closure-comparison');
    const after = play([...sources, 'GIVE ME A HINT', 'NO']);
    expect(after.scenario!.pendingReadOnlyOffer).toBeUndefined();
    expect(after.scenario!.events).toEqual([]);
    expect(after.scenario!.observations).toEqual(play([...sources, 'GIVE ME A HINT']).scenario!.observations);
    expect(before.language?.lastPerson).toBe('P025');
  });
  it.each(['Why is 006 still running?', "Wasn't that service closed?", 'What happened in September 2001?', 'Compare the closure records with Service 006.', 'Why is it calling a closed office?', "What doesn't match between these documents?", 'Is something wrong with Service 006?', 'Inspect them together.'])('recognizes a source-backed investigative question: %s', input => {
    const s = play(sources), r = runInput(s, input);
    expect(r.state.scenario!.events).toEqual(['closure-compared']);
    expect(r.output.links.map(l=>l.fileId)).toContain('authorization');
    expect(r.output.lines.join('\n')).not.toMatch(/Anna|MOTHER|Marsh|N4-17/);
  });
  it('does not count opening sources as solving the discrepancy', () => expect(play(sources).scenario!.events).toEqual([]));
  it('traces the next comparison through a saved offer without submitting a referral', () => {
    const s = play([...sources, 'JOURNAL', 'YES', 'GIVE ME A HINT', 'What is Meridian?']);
    expect(s.scenario!.pendingReadOnlyOffer).toBe('notification-comparison');
    const r = runInput(s, 'YES');
    expect(r.state.scenario!.events).toEqual(['closure-compared', 'notifications-traced']);
    expect(r.output.lines.join('\n')).toMatch(/RECENT ACKNOWLEDGEMENT: NONE|No acknowledgement is recorded/);
    expect(authority(r.state)).toEqual(authority(s));
  });
  it.each(['Do not compare these records', 'What would comparing them do?', 'If I say yes, compare these records', 'You said "compare services"', 'Should I compare closure records?'])('does not execute negated, hypothetical or quoted requests: %s', input => {
    const s = play([...sources, 'GIVE ME A HINT']);
    expect(runInput(s, input).state.scenario!.events).toEqual([]);
  });
  it.each(['YES', 'SHOW ME', 'INSPECT THEM TOGETHER'])('never uses a medical guard for early clarification: %s', input => {
    const r = runInput(newGame(), input);
    expect(r.state.scenario!.events).toEqual([]);
    expect(r.output.lines.join('\n')).not.toMatch(/patient|medical|clinical|CONFIRM OPERATION/);
  });
  it('restores only valid typed offers, never a saved procedure or an unavailable comparison', () => {
    const s = play([...sources, 'JOURNAL']);
    for (const offer of ['CONFIRM OPERATION', 'notification-comparison', { kind: 'closure-comparison' }]) {
      const restored = decodeSave(JSON.stringify({ ...s, scenario: { ...s.scenario, pendingReadOnlyOffer: offer } })).state;
      expect(restored.scenario!.pendingReadOnlyOffer).toBeUndefined();
    }
    const empty = newGame();
    expect(decodeSave(JSON.stringify({ ...empty, scenario: { ...empty.scenario, pendingReadOnlyOffer: 'closure-comparison' } })).state.scenario!.pendingReadOnlyOffer).toBeUndefined();
  });
  it.each([
    ['Why is Service 006 calling?', /Service 006.*(?:alert|ORIGIN)/i],
    ['Who is using Service 006?', /individual|operator|person/i],
    ['Where is Service 006 equipment located?', /location|installed/i],
    ['Where is the department of Historical Technical Operations?', /department.*(?:label|location|address)/i],
    ['What does Service 006 do?', /equipment.*(?:running|operating)/i],
    ['Who called the night desk?', /Service 006.*(?:alert|ORIGIN)/i],
  ])('answers the specific source question: %s', (input, expected) => {
    const r = runInput(newGame(), input);
    expect(r.output.lines.join('\n')).toMatch(expected);
    expect(r.output.lines.join('\n')).not.toContain('NORMAL FUNCTIONS:');
    expect(r.state.scenario!.events).toEqual([]);
  });
  it.each([
    ['OPEN ANNEX_TRANSFER_2001', 'annex-transfer'], ['OPEN ./personnel/work_directory.txt', 'work-directory'],
    ['OPEN \\PERSONNEL\\WORK_DIRECTORY.TXT', 'work-directory'], ['OPEN DOC-QA-03', 'equipment-qa'],
  ])('resolves an unambiguous safe record alias: %s', (input, id) => expect(runInput(newGame(), input).openFileId).toBe(id));
  it('searches public personnel and record IDs, never promoting a protected alias', () => {
    expect(runInput(newGame(), 'SEARCH P023').output.lines.join('\n')).toContain('Thomas Keene');
    expect(runInput(newGame(), 'SEARCH DOC-QA-03').output.links.map(l => l.fileId)).toContain('equipment-qa');
    for (const input of ['OPEN NE-104', 'OPEN ACUTE_EVENT_1996', 'SEARCH NE-104']) {
      const r = runInput(newGame(), input);
      expect(r.openFileId).toBeUndefined();
      expect(r.output.lines.join('\n')).not.toMatch(/PATIENT:|Anna.*patient|N4-17|Helen Marsh/);
    }
  });
  it('accepts common INFO syntax and provides a useful typo example', () => {
    expect(runInput(newGame(), 'INFO SERVICE 006').output.lines.join('\n')).toContain('CONTINUITY MONITOR');
    expect(runInput(newGame(), 'SHEARCH LOG FILES').output.lines.join('\n')).toContain('SEARCH DOC-QA-03');
  });
  it.each(['HAHAHA', 'ARE YOU STUPID?', 'FUCK YOU', 'YOU KEEP REPEATING YOURSELF', 'THIS IS BORING', 'ARE YOU LYING?'])('recognizes a social reaction without changing authority: %s', input => {
    const s = play(sources), r = runInput(s, input);
    expect(r.output.lines.join('\n')).not.toMatch(/dont have a verified|not recognised|clinical synopsis|MOTHER|Anna/);
    expect(authority(r.state)).toEqual(authority(s));
    expect(r.state.scenario!.events).toEqual([]);
  });
  it('uses actual journal state and exposes a permitted comparison', () => {
    const s = play(sources), r = runInput(s, 'WHAT HAVE I DISCOVERED?');
    expect(r.state.scenario!.pendingReadOnlyOffer).toBe('closure-comparison');
    expect(journalSummary(s).join('\n')).toContain('COMPLETED REVIEWS: None.');
    expect(journalSections(s)[1].entries[0].comparison).toBe('COMPARE SERVICES');
    expect(journalSections(s)[0].entries.length).toBe(s.scenario!.observations!.length);
    expect(runInput(r.state, 'YES').state.scenario!.events).toContain('closure-compared');
  });
  it('retains the comparison without repeating its invitation on every factual answer', () => {
    const s = play([...sources, 'What does Service 006 do?', 'What does Service 006 do?']);
    const r = runInput(s, 'What does Service 006 do?');
    expect(r.output.lines.join('\n')).toContain('equipment that must keep running');
    expect([...s.terminalHistory.at(-1)!.lines, ...r.output.lines].filter(line => /Would you like to compare/.test(line))).toHaveLength(1);
    expect(r.state.scenario!.pendingReadOnlyOffer).toBe('closure-comparison');
    expect(r.state.scenario!.events).toEqual([]);
  });
  it('reaches the existing human revelation through natural discovery and deliberate referrals', () => {
    const s = play([...sources, 'Why is 006 still running?', 'GIVE ME A HINT', 'YES', 'GIVE ME A HINT', 'Please report this discrepancy', 'SEND REPORT', 'Call a doctor', 'GIVE ME A HINT', 'Can you review the adaptive reference?', 'GIVE ME A HINT', 'Can you compare survival and distress?']);
    expect(s.scenario!.events).toContain('clinical-approved');
    expect(s.scenario!.events).toContain('welfare-compared');
    expect(s.scenario!.motherQuestion).toBe('offered');
    expect(inspectFile(s, 'NE-104').output.code).toBe('ok');
    expect(s.scenario!.pendingChoice).toBeUndefined();
  });
  it.each(Object.entries(SCENARIO_PATHS))('retains the authored %s ending and exact final confirmation', (ending, steps) => {
    const before = play(steps.slice(0, -1));
    expect(before.scenario!.pendingChoice).toBe(ending);
    const casual = runInput(before, 'YES');
    expect(casual.state.scenario!.outcome).toBeUndefined();
    expect(runInput(decodeSave(JSON.stringify(casual.state)).state, 'CONFIRM OPERATION').state.scenario!.outcome).toBe(ending);
  });
});
