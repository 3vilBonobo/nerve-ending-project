import { hasCaseEvent, type ScenarioState } from '../../state/scenario-state';
/** Guidance describes permitted next reviews; it never grants an event or permission. */
export function scenarioHint(s: ScenarioState): string[] {
    if (s.outcome)
        return [
            "Completed case. Ordinary records and the outcome audit remain readable. A different outcome requires a new session.",
        ];
    if (!hasCaseEvent(s, "closure-compared"))
        return [
            "Use records, STATUS, INFO and LOG to examine company information.",
        ];
    if (!hasCaseEvent(s, "notifications-traced"))
        return [
            "TRACE NOTIFICATIONS compares the available origin and delivery records.",
        ];
    if (!hasCaseEvent(s, "audit-accepted"))
        return ["Ask to report the unresolved handover. You can examine the packet before separately saying SEND REPORT."];
    if (!hasCaseEvent(s, "clinical-approved"))
        return [
            "CHECK REPORT shows the receipt. Ask the responsible reviewer to examine your retained sources to proceed.",
        ];
    if (!hasCaseEvent(s, "dependency-reviewed"))
        return [
            "TEST THE CASE FOR REPLACEMENT examines the stored copy; TEST THE CASE FOR CONTINUING compares survival and distress. Each assembles the authorized technical/clinic review. REVIEW FALLBACKS remains available.",
        ];
    if (!hasCaseEvent(s, "welfare-compared"))
        return [
            "COMPARE SURVIVAL AND DISTRESS examines the documented clinical disagreement.",
        ];
    if (!hasCaseEvent(s, "controls-observed"))
        return [
            "TEST THE INSTABILITY EXPLANATION / VIEW RAW COMPARISON requests blinded read-only observations. RUN BLIND CONTROLS also works. No answer to MOTHER is required.",
        ];
    if (!hasCaseEvent(s, "translation-reviewed"))
        return ["REQUEST INDEPENDENT REVIEW obtains the medical interpretation."];
    if (!hasCaseEvent(s, "packet-verified"))
        return [
            hasCaseEvent(s, 'onsite-staff-acknowledged') && ['marsh-signed', 'navarro-signed', 'patel-verified'].every(e => s.events.includes(e as 'marsh-signed'))
                ? "The acknowledgements are ready. REVIEW RISKS compares their forecasts with your retained source evidence."
                : "SHOW SIGNATURES displays existing receipts. REQUEST READINESS REVIEW obtains outstanding acknowledgements; REVIEW RISKS compares the witness packet.",
        ];
    return [
        "MAINTAIN SUPPORT / SUBMIT SEPARATION WITNESS opens a full risk preview. Separately type CONFIRM OPERATION or CANCEL. DEFER DECISION leaves the review open.",
    ];
}
