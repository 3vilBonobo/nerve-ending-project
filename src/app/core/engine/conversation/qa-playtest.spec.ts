import { describe, expect, it } from 'vitest';
import { inspectFile, newGame, runInput } from '../game';
import { decodeSave } from '../../persistence/saves';
import { classify } from '../../interpretation/basic/fallback';
import { QA_PLAYTEST } from './qa-playtest.fixture';
import { SCENARIO_PATHS } from '../scenario/scenario-playthroughs';
import type { Interpretation, Transition } from '../../models';

const reload = (r: Transition) => ({ ...r, state: decodeSave(JSON.stringify(r.state)).state });
function replay(classified = false, stop = Infinity) {
    let state = newGame();
    const turns = new Map<number, Transition>();
    for (const step of QA_PLAYTEST.filter(s => s.sequence <= stop)) {
        const prediction = classified && step.input ? classify(step.input, { ...state, scenarioVersion: '1.0',
            lastService: state.language?.lastService, lastPerson: state.language?.lastPerson,
            lastRecord: state.language?.lastRecord, scenarioEvents: state.scenario?.events }) : undefined;
        const result = reload(step.read ? inspectFile(state, step.read) : runInput(state, step.input!, prediction));
        state = result.state;
        turns.set(step.sequence, result);
    }
    return { state, turns };
}
const lines = (r: Transition) => r.output.lines.join(' ');
const seeded = () => replay(false, 166).state;

describe('Recorded QA 67205a4b investigation', () => {
    it.each([false, true])('replays the complete session with classifier=%s and save restoration every turn', classified => {
        const { state, turns } = replay(classified);
        expect(turns.size).toBe(QA_PLAYTEST.length);
        expect(lines(turns.get(58)!)).toContain('remote records');
        expect(lines(turns.get(194)!)).toContain('Providence, Rhode Island');
        expect(turns.get(126)!.state.language?.lastPerson).toBe('P025');
        expect(turns.get(131)!.state.language?.lastPerson).toBe('P007');
        expect(lines(turns.get(178)!)).toContain('ORIGIN: Service 006');
        expect(lines(turns.get(182)!)).toContain('PHYSICAL EQUIPMENT LOCATION / NOT ESTABLISHED');
        expect(lines(turns.get(170)!)).toContain('RETAINED LOG');
        expect(turns.get(170)!.output.code).toBe('ok');
        expect(lines(turns.get(228)!)).toContain('CALL_QUEUE.LOG');
        expect(lines(turns.get(228)!)).toContain('02:13');
        expect(lines(turns.get(250)!)).toContain('automatic scheduled notification');
        expect(turns.get(250)!.state.pendingClarification).toBeUndefined();
        expect(lines(turns.get(310)!)).toContain('different events');
        expect(lines(turns.get(315)!)).toContain('no replacement destination');
        expect(lines(turns.get(319)!)).toContain('SAVED DESTINATION: Night desk / extension 214');
        expect(turns.get(319)!.state.pendingClarification).toBeUndefined();
        expect(lines(turns.get(288)!)).toContain('SOURCES ENCOUNTERED');
        expect(lines(turns.get(288)!)).toContain('CLOSURE_LIST.TXT');
        expect([...turns].some(([seq, r]) => seq < 300 && /Would you like to compare/.test(lines(r)))).toBe(true);
        expect(state.scenario!.events).toContain('closure-compared');
        expect(state.scenario!.events).not.toContain('audit-accepted');
        expect(state.scenario!.events).not.toContain('clinical-approved');
        for (const r of turns.values()) expect(lines(r)).not.toMatch(/N4-17|neural-regulation injury|PATIENT: ANNA/);
    });
    it.each(['open log 006', 'read log service 006', 'OPEN INFO 006'])('interprets the read-only service view %s', input => {
        const r = runInput(newGame(), input);
        expect(r.output.code).toBe('ok');
        expect(lines(r)).toContain('CONTINUITY MONITOR');
        expect(r.state.language?.lastService).toBe('006');
        expect(r.state.scenario!.events).toEqual([]);
    });
    it.each(['show me the 006 alert', 'Can you show its warning?', 'Show me the notification'])('retrieves the actual retained alert for %s', input => {
        const r = runInput(seeded(), input);
        expect(lines(r)).toContain('RETAINED ALERT / DELIVERY RECORD');
        expect(lines(r)).toContain('CALL_QUEUE.LOG');
        expect(r.output.links.map(l => l.fileId)).toContain('call');
        expect(r.state.scenario!.events).not.toContain('notifications-traced');
    });
    it.each(['wher are its warnings being sent?', 'Where do the alerts go now?', 'Where are the notifications sent after the desk closed?'])('resolves warning destinations in context: %s', input => {
        let state = runInput(seeded(), 'compare those records').state;
        state = runInput(state, 'what happened to the warnings of night desk after everyone left?').state;
        const r = runInput(state, input);
        expect(lines(r)).toContain('SAVED DESTINATION: Night desk / extension 214');
        expect(r.state.pendingClarification).toBeUndefined();
        expect(r.state.scenario!.events).toEqual(['closure-compared']);
        expect(r.state.scenario!.pendingReadOnlyOffer).toBe('notification-comparison');
        expect(runInput(r.state, 'compare the notification records').state.scenario!.events).toContain('notifications-traced');
    });
    it('uses an explicit company subject over stale service context or a wrong prediction', () => {
        const wrong: Interpretation = { intent: 'q_plain_service_location', method: 'semantic', provider: 'browser-ai', entityId: 'service-006', needsClarification: false };
        const r = runInput(seeded(), 'Where is Meridian located?', wrong);
        expect(lines(r)).toContain('Providence, Rhode Island');
        expect(lines(r)).not.toContain('no verified equipment address');
        const person = runInput(r.state, 'where is E lin now?', wrong);
        expect(lines(person)).toContain('public work profile ends in 2001');
    });
    it('offers comparisons from evidence, accepts ordinary words, and clears a declined opportunity', () => {
        let state = inspectFile(newGame(), 'authorization').state;
        const read = inspectFile(state, 'register');
        expect(lines(read)).toContain('Would you like to compare');
        expect(read.state.scenario!.events).toEqual([]);
        const declined = runInput(read.state, 'not now');
        expect(declined.state.scenario!.pendingReadOnlyOffer).toBeUndefined();
        expect(runInput(declined.state, 'yes').state.scenario!.events).toEqual([]);
        state = runInput(declined.state, 'Why is Service 006 calling the closed desk?').state;
        const accepted = runInput(state, 'compare those records');
        expect(accepted.state.scenario!.events).toContain('closure-compared');
        expect(accepted.state.scenario!.pendingReadOnlyOffer).not.toBe('closure-comparison');
    });
    it.each(['No thanks', 'Do not compare these records', 'not now'])('clears both comparison and source callbacks after %s', decline => {
        let state = runInput(newGame(), 'Why is 006 still running?').state;
        expect(state.scenario!.pendingReadOnlyOffer).toBe('closure-comparison');
        state = reload(runInput(state, decline)).state;
        expect(state.scenario!.pendingReadOnlyOffer).toBeUndefined();
        expect(state.language?.pendingSource).toBeUndefined();
        expect(runInput(state, 'yes').state.scenario!.events).toEqual([]);
    });
    it.each(['personnel', 'technical', 'administrative'])('supports the %s route without boredom or hidden commands', route => {
        const steps = route === 'personnel' ? ['Who is Evelyn Lin?', 'What did she complain about?', 'OPEN authorization', 'INFO 006']
            : route === 'technical' ? ['INFO 006', 'open log 006', 'OPEN maintenance', 'OPEN authorization']
                : ['OPEN annex-transfer', 'OPEN authorization', 'OPEN register', 'OPEN maintenance', 'OPEN call'];
        let state = steps.reduce((s, input) => reload(runInput(s, input)).state, newGame());
        state = runInput(state, 'compare those records').state;
        const destination = runInput(state, 'Where are the warnings sent?');
        expect(lines(destination)).toContain('extension 214');
        state = runInput(destination.state, 'compare the notification records').state;
        state = runInput(state, 'Please report this discrepancy').state;
        state = runInput(state, 'SEND REPORT').state;
        expect(state.scenario!.events).toContain('audit-accepted');
    });
    it.each(Object.entries(SCENARIO_PATHS))('keeps the %s ending after the recorded opening', (ending, path) => {
        const state = path.reduce((s, input) => reload(runInput(s, input)).state, replay().state);
        expect(state.scenario!.outcome).toBe(ending);
    });
});
