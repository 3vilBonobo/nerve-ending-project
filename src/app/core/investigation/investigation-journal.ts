import { FILES, fileById } from "../content/record-registry";
import type { GameState } from "../models";
import { canRead } from "../engine/story/continuation";
import { comparisonReady, observations, observedFact, routingReady } from "./observations";
import { hasCaseEvent } from "../state/scenario-state";
import { availableComparison, comparisonInvitation } from './comparison-offers';
import { PUBLIC_PERSONNEL } from '../content/corporate-records';
export interface JournalEntry {
    id: string;
    text: string;
    references: string[];
    fileIds: string[];
    command?: string;
    comparison?: 'COMPARE SERVICES' | 'TRACE NOTIFICATIONS';
}
/** Human summaries are views of discoveries, never an additional source of story facts. */
export function humanJournalSections(state:GameState):{title:string;entries:JournalEntry[]}[]{
    const legacy=journalSections(state);if(!state.scenario)return [];
    const found=legacy[0].entries.map(entry=>({...entry,text:({
        authorization:'The September 2001 filing lists Service 006 as closed.',
        company:'The public office closed in September 2001.',
        maintenance:'The handover note says the old desk phone was removed.',
        call:'The saved call queue contains unanswered messages to the night desk.',
        'INFO:006':'The retained November 2003 observation reports Service 006 running.',
        'LOG:006':'The service log records attempts to send alerts without acknowledgement.',
        'LOG:003':'The routing log records the saved notification destination.',
    } as Record<string,string>)[entry.id]??'You examined '+entry.text+'.',references:['Dated '+(observations(state.scenario!).find(o=>o.sourceId===entry.id)?.timestamp??'in the case ledger')]}));
    const reviewed=legacy[2].entries.map(entry=>({...entry,text:({
        'closure-compared':'You compared the closure filing with the later service observation. Closure paperwork does not prove the equipment stopped.',
        'notifications-traced':'You compared the saved destination with the removed phone and unanswered messages. Delivery does not prove anyone heard them.',
        'audit-accepted':'Your report was accepted for checking. Intake alone does not confirm a human read.',
        'human-read':'A human read of the report has been recorded.',
        'clinical-approved':'The authorized clinical review has released its permitted extracts.',
        'dependency-reviewed':'You reviewed the shared reference and its dependencies.',
        'welfare-compared':'You compared the separate survival and welfare assessments.',
        'controls-observed':'You examined the controlled observations.',
        'translation-reviewed':'An independent medical interpretation has been recorded.',
        'packet-verified':'The required review packet has been verified.',
        'human-procedure-executed':'The confirmed separation procedure is recorded.',
        'continuation-confirmed':'The confirmed continuation decision is recorded.',
    } as Record<string,string>)[entry.id]??'Recorded review: '+entry.text+'.'}));
    const people=(state.language?.peopleSeen??(state.language?.lastPerson?[state.language.lastPerson]:[])).flatMap(id=>{
        const p=PUBLIC_PERSONNEL.find(p=>p.id===id);return p?[{id:'person-'+id,text:p.name+' — '+p.role+'.',references:['Public work profile '+id],fileIds:['work-directory']}]:[];
    });
    const places=(state.language?.placesSeen??[]).map(id=>({id:'place-'+id,text:({headquarters:'Meridian’s main office: Providence, Rhode Island.',annex:'The former annex office appears in the closure records.',massachusetts:'The company profile mentions engineering and calibration facilities in Massachusetts; it does not provide a complete directory.'} as Record<string,string>)[id],references:[],fileIds:id==='annex'?['company']:['corporate-profile']}));
    const questions:JournalEntry[]=state.scenario.outcome?[]:[{id:'next-question',text:investigationHint(state,1)[0],references:[],fileIds:[]}];
    const differences=legacy[1].entries.map(e=>({...e,text:e.id==='closure'?'The 2001 paperwork says closed; the later service observation says running. What changed?':'Messages were addressed to the old night desk, but its phone had been removed and no acknowledgement is recorded.',references:observations(state.scenario!).filter(o=>e.references.includes(o.reference)).map(o=>(fileById(o.sourceId)?.title??o.reference)+' — '+o.timestamp)}));
    return [{title:'What you found',entries:[...reviewed,...found]},
        {title:'What doesn’t fit',entries:differences},
        {title:'Questions still open',entries:questions},
        {title:'People and places',entries:[...people,...places]},
        {title:'Sources and technical details',entries:legacy.flatMap(s=>s.entries)}];
}
export function journalSections(state: GameState): {
    title: string;
    entries: JournalEntry[];
}[] {
    const s = state.scenario;
    if (!s)
        return [];
    const permitted = (ids: string[]) => ids.filter((id) => {
        const f = fileById(id);
        return f && canRead(state, f);
    });
    const observed = observations(s)
        .filter((o) => !fileById(o.sourceId) || permitted([o.sourceId]).length)
        .map((o) => ({
        id: o.sourceId,
        text: fileById(o.sourceId)?.title ?? o.reference,
        references: [`${o.reference} / ${o.timestamp} / ${o.scope}`],
        fileIds: permitted([o.sourceId]),
        ...(/^(STATUS|INFO:|LOG:)/.test(o.sourceId)
            ? { command: o.reference }
            : {}),
    }));
    const unresolved: JournalEntry[] = [];
    if (comparisonReady(s) && !hasCaseEvent(s, "closure-compared"))
        unresolved.push({
            id: "closure",
            text: "An administrative closure and a later operating observation describe different conditions. Why?",
            references: observations(s)
                .filter((o) => o.facts.some((f) => f === "closure-006" || f === "running-006"))
                .map((o) => o.reference),
            fileIds: permitted(["authorization", "register"]),
            comparison: 'COMPARE SERVICES',
        });
    if (routingReady(s) && !hasCaseEvent(s, "notifications-traced"))
        unresolved.push({
            id: "routing",
            text: "A saved notification destination, a removed desk phone and missing acknowledgements. What does delivery establish?",
            references: observations(s)
                .filter((o) => o.facts.some((f) => ["destination-214", "retired-desk", "unacknowledged"].includes(f)))
                .map((o) => o.reference),
            fileIds: permitted(["call", "maintenance"]),
            ...(hasCaseEvent(s, 'closure-compared') ? { comparison: 'TRACE NOTIFICATIONS' as const } : {}),
        });
    const reviewed: JournalEntry[] = s.events.map((id) => ({
        id,
        text: id.replaceAll("-", " "),
        references: [`Case ledger / ${id} / recorded`],
        fileIds: permitted(id==='closure-compared'?['authorization','register']:id==='notifications-traced'?['call','maintenance']:id.startsWith('audit-')?['authorization']:['human-read','clinical-approved'].includes(id)?['NE-106']:id.includes('acknowledged')||id==='dependency-reviewed'?['NE-108','NE-109','NE-110']:id==='welfare-compared'?['NE-111']:id.startsWith('controls-')||id==='translation-reviewed'?['NE-112']:id==='human-procedure-executed'?['NE-115']:id==='continuation-confirmed'?['NE-116']:['NE-113','NE-114']),
    }));
    return [
        { title: "Observed", entries: observed },
        { title: "Unresolved", entries: unresolved },
        { title: "Reviewed", entries: reviewed },
    ];
}
export function journalLines(state: GameState): string[] {
    return [
        "INVESTIGATION JOURNAL",
        ...journalSummary(state),
        ...journalSections(state).flatMap((section) => [
            section.title.toUpperCase(),
            ...(section.entries.length
                ? section.entries.flatMap((e) => [
                    e.text,
                    ...e.references.map((r) => "  " + r),
                ])
                : ["No entries."]),
        ]),
        ...investigationHint(state, 1),
    ];
}
export function journalSummary(state: GameState): string[] {
    const s = state.scenario;
    if (!s) return [];
    const closure = hasCaseEvent(s, 'closure-compared'), routing = hasCaseEvent(s, 'notifications-traced');
    return [
        `CURRENT OBSERVATIONS: ${observations(s).length} retained sources. ${comparisonReady(s) ? 'The 2001 closure and later 006 execution are both available.' : 'Open sources to retain dated observations.'}`,
        `ESTABLISHED COMPARISONS: ${closure ? 'Administrative closure and confirmed technical stop are distinct.' : 'No cross-source discrepancy reviewed yet.'}${routing ? ' Retired notification destination compared with unacknowledged alerts.' : ''}`,
        `QUESTIONS WORTH INVESTIGATING: ${investigationHint(state, 2)[0]}`,
        `AVAILABLE PERMITTED COMPARISONS: ${availableComparison(state) === 'closure-comparison' ? 'Closure filing beside Service 006. Say COMPARE THEM or use the journal comparison button.' : availableComparison(state) === 'notification-comparison' ? 'Call queue and service logs beside the retired desk. Say COMPARE THE NOTIFICATION DESTINATION or use the journal comparison button.' : 'Source links below remain available for inspection.'}`,
        `COMPLETED REVIEWS: ${s.events.length ? s.events.join(', ').replaceAll('-', ' ') : 'None.'}`,
    ];
}
export function hintObjective(state: GameState): string {
    const s = state.scenario!;
    return s.outcome
        ? "completed"
        : !hasCaseEvent(s, "closure-compared")
            ? "closure"
            : !hasCaseEvent(s, "notifications-traced")
                ? "routing"
                : !hasCaseEvent(s, "audit-accepted")
                    ? "referral"
                    : !hasCaseEvent(s, "clinical-approved")
                        ? "human-review"
                        : !hasCaseEvent(s, "dependency-reviewed")
                            ? "dependency"
                            : !hasCaseEvent(s, "welfare-compared")
                                ? "welfare"
                                : !hasCaseEvent(s, "controls-observed")
                                    ? "controls"
                                    : !hasCaseEvent(s, "translation-reviewed")
                                        ? "interpretation"
                                        : !hasCaseEvent(s, "packet-verified")
                                            ? "signatures"
                                            : "witness";
}
/** Three request-driven levels. Higher levels name available sources, never their unseen contents. */
export function investigationHint(state: GameState, level: number): string[] {
    const s = state.scenario!, objective = hintObjective(state), strong = Math.max(0, Math.min(2, level - 1));
    const hints: Record<string, string[]> = {
        closure: comparisonReady(s)
            ? [
                  comparisonInvitation('closure-comparison'),
                "Compare the dates and status claims in your closure record and service observation.",
                "You can ask “Why is 006 still running?” or inspect /ADMIN/CLOSURE_LIST.TXT beside INFO 006.",
            ]
            : [
                observedFact(s, 'closure-006') ? "You have a closure filing. STATUS or INFO 006 lets you check the service observation against it."
                  : observedFact(s, 'running-006') ? "You have a service observation. The administrative closure records offer a separate dated account."
                  : "Start with company records, the staff directory or STATUS for services. Follow what interests you; ask for a clearer hint when you need one.",
                observedFact(s, 'closure-006') ? "The filing records an administrative decision. Use STATUS or INFO 006 to check what was actually observed running."
                  : observedFact(s, 'running-006') ? "Compare the dated service observation with the administrative filing: OPEN Closure list."
                  : "The administrative records and service registry are available to inspect. Their dates matter.",
                "Open /ADMIN/CLOSURE_LIST.TXT and request INFO 006. You can then ask to compare what they say.",
            ],
        routing: [
              routingReady(s) ? comparisonInvitation('notification-comparison') : "What would establish whether the recorded notification destination could acknowledge an alert?",
            "The permitted service logs, call queue and shift handover can be inspected together.",
            "Inspect LOG 006, LOG 003, /OPERATIONS/CALL_QUEUE.LOG and /OPERATIONS/SHIFT_HANDOVER.TXT. You can ask to compare the destination with the retired desk.",
        ],
        referral: [
            "An unresolved source comparison can be referred for review. Reading it does not submit it.",
            "The comparison and notification records can support an integrity referral.",
            "If you want to submit the comparison, ask “Please report this discrepancy.” Intake does not authorize clinical access.",
        ],
        "human-review": [
            "Referral intake and a human review are separate.",
            "The packet is assigned to a specialist equipment-support reviewer who can examine the outstanding obligation.",
            "Ask the responsible reviewer to examine the sources. The reviewer decides what summary may be released.",
        ],
        dependency: [
            "What evidence would establish the limits of a replacement?",
            "Authorized engineering and clinic records can be compared.",
            "You can request the adaptive-reference or fallback review.",
        ],
        welfare: [
            "Do the available measures describe the same thing?",
            "The authorized survival and welfare assessments address different observations.",
            "You can ask to compare survival and distress.",
        ],
        controls: [
            "What could test an interpretation without changing treatment?",
            "Supervised observations and silence controls address uncertainty.",
            "You can request blind controls or their raw comparison.",
        ],
        interpretation: [
            "Observation is separate from interpretation.",
            "Independent medical review can assess the controlled observations.",
            "You can request independent review of the signal comparison.",
        ],
        signatures: [
            "Who has actually acknowledged the review?",
            "Medical signatures, technical verification and clinic receipts are separate.",
            "Inspect signatures, request a readiness review for outstanding acknowledgements, then request a risk-packet comparison.",
        ],
        witness: [
            "The final review leaves a deliberate choice with the witness.",
            "The risk packet explains the scope of each available choice.",
            "MAINTAIN SUPPORT or SUBMIT SEPARATION WITNESS opens a preview. CONFIRM OPERATION remains a separate exact request. Deferral is available.",
        ],
        completed: [
            "The outcome audit remains readable.",
            "The completed review cannot authorize another operation.",
            "Open the permitted outcome audit in /AUDIT.",
        ],
    };
    return [hints[objective][strong]];
}
export const journalLinks = (state: GameState) => FILES.filter((f) => canRead(state, f) &&
    journalSections(state).some((s) => s.entries.some((e) => e.fileIds.includes(f.id)))).map((f) => ({ fileId: f.id, label: f.path }));
