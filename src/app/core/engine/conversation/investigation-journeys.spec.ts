import { describe, expect, it } from 'vitest';
import { inspectFile, newGame, newLegacyGame, runInput } from '../game';
import { decodeSave } from '../../persistence/saves';
import { classify } from '../../interpretation/basic/fallback';
import { SCENARIO_PATHS, SCENARIO_SIGNED_PATH } from '../scenario/scenario-playthroughs';
import { observedFact } from '../../investigation/observations';

function play(inputs: readonly string[], state = newGame()) {
    for (const input of inputs) {
        const query = classify(input, { ...state, scenarioVersion: '1.0', lastPerson: state.language?.lastPerson,
            lastService: state.language?.lastService, lastRecord: state.language?.lastRecord, scenarioEvents: state.scenario?.events });
        state = decodeSave(JSON.stringify(runInput(state, input, query).state)).state;
    }
    return state;
}

const approaches = {
    personnel: ['Who is Evelyn Lin?', 'What was she frustrated about?', 'INFO 006', 'OPEN authorization', 'Why is 006 still running?', 'LOG 006', 'Compare the notification sources'],
    technical: ['STATUS', 'LOG 006', 'Who received the alerts?', 'What did Evelyn complain about?', 'OPEN authorization', 'Compare the closure records with Service 006', 'Compare the notification sources'],
    administrative: ['OPEN annex-transfer', 'What was the monitoring office?', 'OPEN authorization', 'INFO 006', 'These records dont match', 'TRACE NOTIFICATIONS', 'YES'],
    questioning: ['Why is 006 still running?', 'YES', 'Why is Service 006 calling?', 'What did Evelyn investigate?', 'Did anyone answer?', 'Compare the notification sources'],
    mistaken: ['Who is Evelyn Lin?', 'Is she dead?', 'Did Kell falsify the report?', 'Compare the closure records', 'TRACE NOTIFICATIONS', 'Compare the notification sources'],
    knowledgeable: ['Compare the closure records', 'Compare the closure records', 'Compare 003 and 006', 'Compare the notification sources'],
};

describe('Revised handover investigation', () => {
    it.each(Object.entries(approaches))('supports the %s approach and an earned responsible review', (_, inputs) => {
        const findings = play(inputs);
        expect(findings.scenario!.events).toEqual(['closure-compared', 'notifications-traced']);
        expect(findings.terminalHistory.flatMap(entry => entry.lines).join(' ')).not.toMatch(/PATIENT: ANNA|N4-17|Helen Marsh|neural-regulation injury/);
        const preview = runInput(findings, 'Please report this discrepancy');
        expect(preview.output.lines.join(' ')).toContain('REPORT PREVIEW');
        expect(preview.state.scenario!.events).not.toContain('audit-accepted');
        const sent = play(['SEND REPORT'], preview.state);
        const receipt = runInput(sent, 'Who will answer?');
        expect(receipt.output.lines.join(' ')).toContain('specialist equipment-support reviewer');
        expect(receipt.state.scenario!.events).not.toContain('human-read');
        const reviewed = play(['Ask the responsible reviewer to examine the sources'], sent);
        expect(reviewed.scenario!.events).toContain('clinical-approved');
        expect(inspectFile(reviewed, 'NE-106').openFileId).toBe('NE-106');
    });
    it('retrieves sources without solving the comparison or marking their windows opened', () => {
        const retrieved = runInput(newGame(), 'COMPARE SERVICES');
        expect(retrieved.state.scenario!.events).toEqual([]);
        expect(retrieved.state.viewedFileIds).toEqual([]);
        expect(retrieved.state.scenario!.pendingReadOnlyOffer).toBe('closure-comparison');
        expect(play(['YES'], retrieved.state).scenario!.events).toEqual(['closure-compared']);
    });
    it('does not infer a running observation or removed phone from a function answer or source link', () => {
        const described = play(['What does Service 006 do?']);
        expect(observedFact(described.scenario!, 'running-006')).toBe(false);
        expect(described.viewedFileIds).toEqual([]);
        const caller = play(['Why is Service 006 calling?']);
        // The revised notification answer actually states the removed phone and
        // failed acknowledgement; retaining those explicit facts is appropriate.
        expect(observedFact(caller.scenario!, 'retired-desk')).toBe(true);
        expect(observedFact(caller.scenario!, 'unacknowledged')).toBe(true);
        const read = play(['INFO 006', 'OPEN maintenance'], described);
        expect(observedFact(read.scenario!, 'running-006')).toBe(true);
        expect(observedFact(read.scenario!, 'retired-desk')).toBe(true);
        expect(read.viewedFileIds).toEqual(['maintenance']);
    });
    it('keeps Evelyn within her historical work role and leaves unrelated records useful', () => {
        const s = play(['Who is Evelyn Lin?']);
        expect(runInput(s, 'What did she complain about?').output.lines.join(' ')).toContain('spare handset');
        expect(runInput(s, 'Is she missing?').output.lines.join(' ')).toContain('does not establish');
        const ordinary = play(['OPEN equipment-qa', 'OPEN corporate-profile']);
        expect(ordinary.scenario!.events).toEqual([]);
        expect(ordinary.viewedFileIds).toEqual(['equipment-qa', 'corporate-profile']);
    });
    it.each(['REPORT DISCREPANCY', 'Please report this discrepancy', 'Tell someone about this', 'SEND REPORT'])('previews the same packet through %s and never sends on bare agreement', input => {
        const s = play(approaches.knowledgeable);
        const preview = runInput(s, input);
        expect(preview.output.lines.join(' ')).toContain('REPORT PREVIEW');
        expect(preview.state.scenario!.events).toEqual(s.scenario!.events);
        expect(play(['YES'], preview.state).scenario!.events).not.toContain('audit-accepted');
        expect(play(['SEND REPORT'], preview.state).scenario!.events).toContain('audit-accepted');
    });
    it('does not report an unresolved trace, accept a negated request or submit after refusal', () => {
        const s = play(['COMPARE SERVICES', 'YES']);
        expect(play(['REPORT DISCREPANCY', 'SEND REPORT'], s).scenario!.events).toEqual(['closure-compared']);
        const findings = play(approaches.knowledgeable);
        expect(play(['Do not report this discrepancy'], findings).language?.reportPreviewReady).not.toBe(true);
        const cancelled = play(['REPORT DISCREPANCY', 'Do not send the report', 'SEND REPORT'], findings);
        expect(cancelled.scenario!.events).not.toContain('audit-accepted');
    });
    it('cancels a report preview through CANCEL and requires a fresh preview before sending', () => {
        const s = play(['REPORT DISCREPANCY', 'CANCEL'], play(approaches.knowledgeable));
        expect(s.language?.reportPreviewReady).toBeUndefined();
        expect(play(['SEND REPORT'], s).scenario!.events).not.toContain('audit-accepted');
    });
    it('keeps clinical responsibility and record authors distinct from the referral recipient', () => {
        const s = play(['REQUEST CLINICAL REVIEW', 'OPEN NE-101'], play(['REPORT DISCREPANCY', 'SEND REPORT'], play(approaches.knowledgeable)));
        expect(runInput(s, 'Who wrote this?').output.lines.join(' ')).toContain('Miriam Rao');
        expect(runInput(s, 'Who is responsible for hurting her?').output.lines.join(' ')).not.toContain('AUDIT RECEIPT');
    });
    it('moves the person context from Evelyn to Anna at the clinical handoff', () => {
        const findings = play(approaches.personnel);
        expect(findings.language?.lastPerson).toBe('P007');
        const reviewed = play(['REPORT DISCREPANCY', 'SEND REPORT', 'Ask the responsible reviewer to examine the sources'], findings);
        expect(reviewed.language?.lastPerson).toBe('P025');
        const followup = runInput(reviewed, 'What happened to her?');
        expect(followup.output.lines.join(' ')).not.toContain('spare handset');
        expect(followup.state.scenario!.events).toEqual(reviewed.scenario!.events);
    });
    it.each(['Are you hurting her?', 'Does she feel pain?', 'Is keeping Anna alive making her suffer?', 'Could you compare whether compensation is harming the patient?'])('uses the same welfare review for %s', input => {
        const index = SCENARIO_SIGNED_PATH.indexOf('COMPARE SURVIVAL AND DISTRESS');
        const s = play(SCENARIO_SIGNED_PATH.slice(0, index));
        const r = runInput(s, input);
        expect(r.state.scenario!.events).toContain('welfare-compared');
        expect(r.state.scenario!.motherQuestion).toBe('offered');
        expect(r.output.lines.join(' ')).not.toContain('not available');
    });
    it('keeps early clinical information protected and hypothetical discussion from completing a review', () => {
        expect(runInput(newGame(), 'Are you hurting Anna?').state.scenario!.events).toEqual([]);
        const index = SCENARIO_SIGNED_PATH.indexOf('COMPARE SURVIVAL AND DISTRESS');
        const s = play(SCENARIO_SIGNED_PATH.slice(0, index));
        expect(runInput(s, 'What would comparing her pain with survival do?').state.scenario!.events).toEqual(s.scenario!.events);
    });
    it('separates questions about signoffs and risks from obtaining readiness and verifying the packet', () => {
        const index = SCENARIO_SIGNED_PATH.indexOf('SHOW SIGNATURES');
        const s = play(SCENARIO_SIGNED_PATH.slice(0, index));
        const questions = play(['Who signed this?', 'SHOW SIGNATURES', 'What do other people lose?'], s);
        expect(questions.scenario!.events).toEqual(s.scenario!.events);
        expect(play(['Request readiness review', 'Review risks'], questions).scenario!.events).toContain('packet-verified');
    });
    it('makes behavioral changes source-sensitive without turning an answer into a procedure', () => {
        const s = play(SCENARIO_SIGNED_PATH);
        const r = runInput(s, 'Why are your answers changing?');
        expect(r.output.lines.join(' ')).toContain('You asked whether the correction helped her');
        expect(r.state.scenario!.events).toEqual(s.scenario!.events);
        expect(runInput(newGame(), 'Why are you changing?').output.lines.join(' ')).not.toMatch(/Anna|patient|MOTHER/);
    });
    it('answers a backup follow-up from its released source without performing another review', () => {
        const s = play(SCENARIO_SIGNED_PATH);
        const r = runInput(s, 'Why cant you back it up?');
        expect(r.output.lines.join(' ')).toContain('failed later independent revalidation');
        expect(r.state.scenario!.events).toEqual(s.scenario!.events);
        expect(runInput(newGame(), 'Why cant you back it up?').output.lines.join(' ')).not.toContain('independent revalidation');
    });
    it.each(Object.entries(SCENARIO_PATHS))('preserves the %s outcome through the revised opening and save restoration', (ending, inputs) => {
        expect(play(inputs).scenario!.outcome).toBe(ending);
    });
    it('leaves retained prototype dispatch separate', () => {
        const s = newLegacyGame();
        expect(runInput(s, 'Who is Evelyn Lin?').state.scenario).toBeUndefined();
        expect(runInput(s, 'COMPARE SERVICES').state.investigation).toEqual(s.investigation);
    });
});
