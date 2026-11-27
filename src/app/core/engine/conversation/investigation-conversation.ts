import type { GameState, Transition } from '../../models';
import { PUBLIC_PERSONNEL, publicPersonnelLines } from '../../content/corporate-records';
import { fileById } from '../../content/record-registry';
import { fileObservation, observeSource, observations, comparisonReady } from '../../investigation/observations';
import { initialLanguage } from '../../investigation/language-memory';
import { offerComparison } from '../../investigation/comparison-offers';
import { hasCaseEvent } from '../../state/scenario-state';
import { parseCommand } from '../commands';
import { scenarioInteraction } from '../scenario/scenario';
import { nonActionDiscussion, scenarioFamily } from '../scenario/scenario-routing';
import { normal } from '../scenario/scenario-text';
import { careInterpretation } from '../scenario/scenario-decisions';

/** Raw, source-backed conversation shared by ordinary questions and deliberate review requests. */
export function investigationConversation(state: GameState, input: string): Transition | undefined {
    const s = state.scenario;
    if (!s || parseCommand(input)) return undefined;
    const t = normal(input);
    const has = (event: Parameters<typeof hasCaseEvent>[1]) => hasCaseEvent(s, event);
    const family = scenarioFamily(input);
    const discussion = nonActionDiscussion(input);
    const memory = { ...initialLanguage(), ...state.language };
    const answer = (topic: string, lines: string[], ids: string[] = [], showRecords = false): Transition => {
        let next = state;
        if (showRecords) {
            for (const id of ids) {
                const file = fileById(id)!;
                lines.push('', file.path, `SOURCE DATE: ${file.modified}`, ...file.body.split('\n'));
                next = observeSource(next, fileObservation(id));
            }
        }
        next = { ...next, lastTopic: `investigation:${topic}`, lastIntent: `q_case_${topic}`,
            language: { ...memory, lastService: topic === 'changed_behavior' && has('closure-compared') && !has('clinical-approved') ? '006' : memory.lastService, lastFamily: undefined, lastSources: ids, lastRecord: ids[0] ?? memory.lastRecord,
                pendingSource: ids.length ? { family: 'ne12_who_el_in', ids } : undefined } };
        return { state: offerComparison(next), output: { lines, links: ids.map(fileId => ({ fileId, label: fileById(fileId)!.path })), code: 'ok', truth: 'record' } };
    };

    // Finalization and historical case replies retain their own exact guards.
    if (s.pendingChoice || s.outcome) return undefined;
    if (t === 'test the instability explanation' && has('welfare-compared'))
        return scenarioInteraction(state, 'VIEW RAW COMPARISON');
    const caseTest = /\btest the case for (replacement|continuing)\b/.exec(t);
    if (caseTest && has('clinical-approved')) {
        if (discussion || !/^test the case for/.test(t))
            return answer('test_scope', ['These comparisons assemble the authorized technical and clinic review. Replacement tests the stored copy; continuing compares survival with distress. No controls, signal interpretation or treatment action is performed.']);
        const replacement = caseTest[1] === 'replacement';
        const reviewed = scenarioInteraction(state, 'REVIEW FALLBACKS')!;
        const compared = replacement ? reviewed : scenarioInteraction(reviewed.state, 'COMPARE SURVIVAL AND DISTRESS')!;
        const id = replacement ? 'NE-107' : 'NE-105';
        const source = fileById(id)!;
        const next = observeSource(compared.state, fileObservation(id));
        return { ...compared, state: next, output: { ...compared.output,
            lines: [replacement ? 'A copy exists. That was never the missing part.' : 'Reduction destabilized her. Restoring compensation restored the measured function.',
                source.path, ...source.body.split('\n'), '',
                'Authenticated engineering/clinic review: three controllers at Harbor Reach and Elm Vale depend on the changing reference. Both clinics acknowledged their contingencies. NE-108, NE-109 and NE-110 remain available.',
                ...(!replacement ? compared.output.lines : []),
                replacement ? 'Does the failed copy establish that continuing is care? TEST THE CASE FOR CONTINUING compares that claim.' : 'Does the variation mean only instability? You can inspect the underlying measurements or request blind controls.'],
            links: [{fileId: id, label: source.path}] } };
    }
    if (s.motherQuestion === 'awaiting-answer' && !family && careInterpretation(input))
        return scenarioInteraction(state, input);
    if (/\bjoke\b|ascii|draw.*cat/.test(t)) return undefined;
    if (/^where am i$/.test(t))
        return answer('connection', ['You are connected to Meridian’s R-02 remote records interface. Your physical location is not established.'], ['readme']);
    if (/^(?:list|show|give)(?: me)? (?:all )?(?:your |the |my )?sources$/.test(t)) {
        const retained = observations(s);
        return answer('source_inventory', ['SOURCES ENCOUNTERED IN THIS SESSION',
            ...retained.map(o => `${o.reference} — ${o.timestamp}`),
            'Other permitted sources are listed in the records browser.'],
            retained.map(o => o.sourceId).filter(id => !!fileById(id)));
    }
    if (has('closure-compared') && /\b(?:why|how|what)\b.*\b(?:different dates|dates differ|two dates|date difference)\b/.test(t))
        return answer('source_dates', ['The dates describe different events: closure filed 18 September 2001; execution observed 6 November 2003 at 02:14. Filing did not establish a technical stop. Check where the notices went after closure.'], ['authorization', 'register', 'call']);
    if (/^(?:what is|whats) going on here$/.test(t))
        return answer('investigation_summary', comparisonReady(s) ? [
            'Service 006 was filed as closed but was observed running two years later. Compare those claims, then check whether its notices reached anyone. This alone does not prove concealment.',
        ] : ['Evelyn’s handover asks who accepted the equipment notices when her desk closed. Her note and the Service 006 registry are available.'], ['lin-handover', 'authorization', 'register']);
    if (family === 'compare' && /fals|fraud|\blie\b|lying/.test(t) && !discussion) {
        const r = scenarioInteraction(state, 'COMPARE SERVICES')!;
        r.output.lines.push('A discrepancy does not establish that a filer knowingly made a false statement. We can investigate the retained claims without assuming a motive.');
        return r;
    }
    if (family === 'trace' && /^(?:(?:can|could|would) you |please )*(?:compare|trace|inspect)\b/.test(t) && !discussion)
        return scenarioInteraction(state, 'TRACE NOTIFICATIONS');

    const reportSubject = /report|referral|packet|reviewer/.test(t);
    const reportFollowup = has('audit-accepted') && (!has('clinical-approved') || reportSubject) &&
        /who.*(?:answer|receiv|read|contact|responsib)|has.*(?:answer|read)|what.*(?:next|happen)|where.*(?:sent|report)/.test(t);
    if (family === 'receipt' || reportFollowup || has('audit-accepted') && reportSubject && /(?:status|received|read yet|any reply|who will answer)/.test(t))
        return scenarioInteraction(state, 'CHECK REPORT');
    if (has('audit-accepted') && /(?:ask|contact|request|have|let|send|continue|proceed)\b.*(?:responsible|assigned|support|specialist)\b.*(?:review|check|examine)|^(?:continue|proceed with) (?:the )?(?:source |responsible )?review$/.test(t)) {
        if (discussion)
            return answer('review_scope', ['The reviewer checks the support obligation against your sources and decides what can be released. Ask them to review when ready.']);
        return scenarioInteraction(state, 'REQUEST CLINICAL REVIEW');
    }
    if (family === 'send-report') return scenarioInteraction(state, input);
    if (family === 'report' && /^(?:(?:can|could|would) you |please |i want to )*(?:report|send|submit|refer|request)\b/.test(t))
        return scenarioInteraction(state, input);
    if (family === 'signature-status' && has('translation-reviewed') || family === 'risk-facts' && has('dependency-reviewed'))
        return scenarioInteraction(state, input);

    // An account changes only as the player's evidence makes it untenable.
    // Access restrictions and a misleading success criterion are distinct.
    if (/\b(?:you|your|mother|r 02|compensation|classification)\b/.test(t) && /normal|success|conceal|left out|exclud|defin|chang|different|behavio|hesitat/.test(t)) {
        if (has('welfare-compared'))
            return answer('changed_behavior', [
                'You asked whether the correction helped her.',
                has('translation-reviewed')
                    ? 'The independent review supports limited intention. My instability account cannot explain that away. I kept restoring function; the next response called for another correction.'
                    : has('controls-observed')
                        ? 'The differences survived concealed expectation cues. Instability alone is no longer a sufficient explanation. The independent reviewers must assess what the differences support.'
                        : 'Both measurements can stand. A repeated response can still be instability. TEST THE INSTABILITY EXPLANATION compares blinded observations against that account.',
                'The comparison retains both measurements. I cannot establish Anna’s wishes from either measure alone.',
            ], ['NE-111']);
        if (has('clinical-approved')) {
            const confronted = observations(s).some(o => o.sourceId === 'NE-105');
            return answer('changed_behavior', confronted ? [
                'The consultation records possible distress. It also records what happened when compensation was reduced.',
                'My measure is narrow: restored regulatory function. The consultation does not establish her wishes. Can this correction be replaced?',
            ] : ['Compensation restores measurable function. That is the measure I have used for successful intervention. The taper consultation, NE-105, lets you check what this measure leaves out.'], ['NE-105']);
        }
        return answer('changed_behavior', [has('closure-compared')
            ? 'I can no longer use the closure filing as a sufficient answer about execution. Your later observation requires a separate explanation.'
            : 'This connection retrieves records and reports permitted service information. If an answer seems inconsistent, ask for its source so we can examine the difference.']);
    }

    const clinicalSubject = /\b(?:anna|her|she|patient|treatment|support|compensation)\b/.test(t);
    const welfare = clinicalSubject && /pain|hurt|suffer|distress|harm|cruel|welfare|successful care|alive.*help|help.*alive/.test(t);
    const measurements = /(?:show|see|inspect|compare|view|check)\b.*(?:raw|actual|underlying|recorded)\b.*(?:data|signal|measurements|observations|responses)/.test(t);
    if (has('clinical-approved') && welfare && !/^(?:open|read|search|report|send)\b/.test(t)) {
        if (!has('dependency-reviewed') || discussion)
            return answer('welfare_sources', [
                'The care record describes both dangerous instability when support was reduced and signs of possible distress during compensation.',
                'Survival alone does not establish successful care. Request the fallback review to check whether this intervention can be replaced and who else depends on it.',
            ], ['NE-105'], true);
        return scenarioInteraction(state, 'COMPARE SURVIVAL AND DISTRESS');
    }
    if (has('clinical-approved') && /(?:request|review|check|examine|compare)\b.*(?:dependenc|replacement|fallback|adaptive reference|backup)/.test(t) && !discussion)
        return scenarioInteraction(state, 'REVIEW FALLBACKS');
    if (has('clinical-approved') && /back ?up|back (?:it|her|the system) up|copy (?:it|her|the reference)|freeze (?:it|the reference)|spare machine/.test(t)) {
        if (has('dependency-reviewed'))
            return answer('replacement_limits', ['The old parameters can be copied. The stored reference reproduced earlier output but failed later independent revalidation. That is why a backup is not yet a validated replacement.'], ['NE-107'], true);
        return answer('replacement_review', ['The trial record describes changing corrections. Whether a stored copy can replace them needs an engineering review. You can request the dependency or fallback review.']);
    }
    if (has('welfare-compared') && measurements && !discussion)
        return scenarioInteraction(state, 'VIEW RAW COMPARISON');
    if (has('welfare-compared') && /test|check|review|inspect|examine/.test(t) && /signal|measurements|observations|interpretation/.test(t)) {
        if (discussion || /^(?:how|what|why|should)\b/.test(t))
            return answer('test_scope', ['A blinded comparison with silence controls can challenge my reading. Request blind controls, then independent medical review. Neither establishes exact words or consent.'], ['NE-111']);
        return scenarioInteraction(state, /independent|doctor|physician|medical/.test(t) ? 'REQUEST INDEPENDENT REVIEW' : 'RUN BLIND CONTROLS');
    }
    if (has('dependency-reviewed') && /other (?:people|patients)|clinics/.test(t) && /risk|withdraw|harm|lose|happen|stop/.test(t))
        return scenarioInteraction(state, 'What do other people lose?');

    const evelyn = /\bevelyn\b|\be lin\b|\blin\b/.test(t) || memory.lastPerson === 'P007' && /\b(?:she|her)\b/.test(t);
    const office = /monitoring office|after hours|night desk|operations annex/.test(t);
    if (evelyn && /dead|died|missing|disappear|where.*(?:now|live|went)|still.*(?:work|employ)|after.*left/.test(t))
        return answer('evelyn_limits', ['The public work profile ends in 2001. Her handover ends her on-call assignment; it does not establish her current whereabouts or a disappearance.'], ['lin-handover']);
    if (evelyn && /who|job|role|work|responsib|department/.test(t) && !/complain|frustrat|notice|investigat|try|checked|report|message|note|letter|what happened|clos/.test(t)) {
        const r = answer('evelyn_role', [
            ...publicPersonnelLines(PUBLIC_PERSONNEL.filter(p => p.id === 'P007')),
            'Her after-hours notices and handover survive in OPERATIONS.',
        ], ['lin-handover', 'maintenance']);
        r.state.language = { ...r.state.language!, lastPerson: 'P007', peopleSeen: [...new Set([...(memory.peopleSeen ?? []), 'P007'])] };
        return r;
    }
    if (evelyn && /complain|frustrat|notice|investigat|try|checked|report|message|note|letter|handover|what happened|clos/.test(t)) {
        const r = answer('evelyn_handover', [
            'Evelyn asked who would receive the outstanding equipment notices after her desk was removed. Her concern does not establish concealment or equipment failure.',
        ], ['lin-handover', 'maintenance'], true);
        r.state.language = { ...r.state.language!, lastPerson: 'P007', peopleSeen: [...new Set([...(memory.peopleSeen ?? []), 'P007'])] };
        return r;
    }
    if (office && /what|purpose|job|work|happen|record|message|guide|explain|responsib/.test(t))
        return answer('after_hours_desk', [
            'The Annex night desk received after-hours equipment notices and escalated unresolved matters. It was not the equipment itself.',
        ], ['night-desk-guide'], true);
    if (!has('clinical-approved') && /who.*(?:responsib|owns|receiv|answer|maintain)|which.*(?:team|department).*(?:owns|responsib|accept)/.test(t) && /006|alert|notice|service|desk|obligation|\bthis\b/.test(t))
        return answer('responsibility', [
            'The receiving desk and the team responsible for the equipment are different roles.',
            has('notifications-traced')
                ? 'Acceptance remains unresolved. You can prepare a source report for the responsible reviewer.'
                : 'Compare the closure, service observation and notification history to check who accepted the work.',
        ], ['lin-handover', 'night-desk-guide']);
    return undefined;
}
