import { SCENARIO_FILES, SCENARIO_RECEIPTS } from '../../content/scenario-records';
import type { ScenarioState } from '../../state/scenario-state';
import { text } from './scenario-text';
/** Human-first presentation; the complete immutable audit remains in scenarioEnding. */
export function scenarioAftermath(s: ScenarioState): string[] {
    if (!s.outcome) return [];
    return [
        '11 NOV 2003 / 09:00',
        ...(s.outcome === 'severance' ? [
            'Anna Voss died after supervised withdrawal. The harmful correction cycle ceased.',
            'Mara Hales died on 10 November despite intensive medical care.',
            'Tomas Ibarra is alive, with material loss of assisted hand/arm coordination. Long-term recovery is unestablished.',
            'Nadia Bellamy is alive in inpatient care after a serious recurrent motor episode. Recovery remains under observation.',
        ] : [
            'Anna Voss remains alive and dependent. Repeated distress-linked activity and corrective intervention continue.',
            'Mara Hales retains N-Series support; no new acute incident was reported in this observation window.',
            'Tomas Ibarra retains supported hand/arm tasks within his rehabilitation limits.',
            'Nadia Bellamy retains adaptive support; no acute review-related episode was recorded.',
            'Reassessment remains open. These observations do not establish that indefinite continuation is safe or ethically acceptable.',
        ]),
        ...closingVoice(s),
    ];
}
const closingVoice = (s: ScenarioState): string[] => s.outcome === 'severance'
    ? ['I can no longer correct her. Her record is still here.']
    : ['All registered services are operating within their current permitted limits.', 'The report is unchanged.'];
/** Endings are rendered from approved receipts; this function cannot commit a choice. */
export const scenarioEnding = (s: ScenarioState): string[] => !s.outcome
    ? []
    : [
        ...text(SCENARIO_RECEIPTS[s.outcome === "severance" ? 0 : 1]),
        "",
        "11 NOV 2003 / 09:00",
        ...text(SCENARIO_FILES.find((f) => f.id === (s.outcome === "severance" ? "NE-115" : "NE-116"))!.body),
        "",
        ...closingVoice(s),
    ];
