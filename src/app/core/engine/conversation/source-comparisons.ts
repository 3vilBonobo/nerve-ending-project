import type { GameState, Transition } from '../../models';
import { availableComparison, validOffer, declinesComparison, offerComparison } from '../../investigation/comparison-offers';
import { comparisonReady } from '../../investigation/observations';
import { fileById } from '../../content/record-registry';
import { scenarioInteraction, nonActionDiscussion } from '../scenario/scenario';
import { normal } from '../scenario/scenario-text';

/** Literal conversational acts only. A model prediction cannot accept an offer. */
export function sourceComparison(state: GameState, input: string): Transition | undefined {
  const s = state.scenario;
  if (!s) return undefined;
  const t = normal(input);
  const accept = /^(?:yes(?: please)?|ok(?:ay)?|sure|please do|go ahead|show me|(?:please )?(?:inspect|compare|show(?: me)?)(?: (?:them|these|those|(?:the|those|these) (?:records|sources|documents)))?(?: together| side by side)?|lets (?:compare|inspect) them)$/.test(t);
  const decline = declinesComparison(t);
  const pending = s.pendingReadOnlyOffer;
  if (pending && validOffer(state, pending) && decline) {
    return { state: { ...state, language: state.language && { ...state.language, pendingSource: undefined }, scenario: { ...s, pendingReadOnlyOffer: undefined } }, output: { lines: ['Understood. The sources remain in your journal; no comparison or review was performed.'], links: [], code: 'ok', truth: 'system' } };
  }
  if (accept && (validOffer(state, pending) || /^(?:inspect|compare|show).*\b(?:them|these|those)\b/.test(t) && availableComparison(state))) {
    const offer = pending ?? availableComparison(state);
    const next = { ...state, scenario: { ...s, pendingReadOnlyOffer: undefined } };
    return scenarioInteraction(next, offer === 'closure-comparison' ? 'COMPARE SERVICES' : 'TRACE NOTIFICATIONS');
  }
  // A stated suspicion is worth examining, not consent to perform a review.
  // Match the whole observation so quotes/hypotheticals cannot become actions.
  const noticed = /^(?:i think )?(?:(?:these|those|the)(?: two)? (?:records|sources|documents) (?:disagree|contradict each other|are inconsistent)|(?:that|this) (?:doesnt|does not) add up|the dates (?:dont|do not) line up|something is inconsistent here)$/.test(t);
  const accusation = /^(?:so )?(?:kell|julian kell|you|someone) (?:must be|is|are) lying$/.test(t);
  if (!s.outcome && !s.pendingChoice && !s.events.includes('clinical-approved') && s.motherQuestion === 'unoffered' && (noticed || accusation)) {
    const ready = comparisonReady(s);
    const delivery = !accusation && availableComparison(state) === 'notification-comparison';
    return { state: offerComparison(state), output: {
      lines: [delivery ? 'The saved destination names the night desk, but the handover says its phone was removed. That does not prove anyone heard an alert.' : ready ? 'The closure filing and later running observation differ. That does not establish why, or prove that someone knowingly lied.' : 'Which sources do you mean? Open the records you want to check; a suspicion alone does not establish a discrepancy.'],
      links: (delivery ? ['call', 'maintenance'] : ready ? ['authorization', 'register'] : []).map(id => ({ fileId: id, label: fileById(id)!.path })), code: 'ok', truth: 'record' } };
  }
  // Preserve negation, hypothetical discussion, final warnings and the later MOTHER question.
  const datedQuestion = /^what happened (?:in|during) (?:september|sep) 2001$/.test(t);
  const observedDifference = /^(?:these|those|the)(?: records| documents| sources)? (?:dont|do not|doesnt|does not) match$/.test(t);
  if (s.outcome || s.pendingChoice || !datedQuestion && !observedDifference && nonActionDiscussion(input)) return undefined;
  const discrepancy = observedDifference || /\b(?:why|how)\b.*(?:006|service|monitor|\bit\b).*(?:still running|running after|closed office|closed desk)|\b(?:wasnt|was not|didnt|did not)\b.*(?:service|006|that|it).*(?:close|stop|shut)|what.*(?:doesnt|does not|dont|do not) match|is (?:there )?(?:something|anything) wrong with (?:service )?006/.test(t);
  const explicit = /^(?:(?:please|can you|could you|would you) )?(?:compare|inspect)\b/.test(t) && /\b(?:closure|closed|006|services|documents|sources|records)\b/.test(t) && !/clinical|patient|survival|distress|fallback|raw|blind|neural|risk|witness|\b003\b/.test(t);
  if ((discrepancy || datedQuestion) && comparisonReady(s) || explicit && !/destination|notification|desk|214/.test(t)) {
    return scenarioInteraction({ ...state, scenario: { ...s, pendingReadOnlyOffer: undefined } }, 'COMPARE SERVICES');
  }
  // Bare agreement without an offer is ordinary clarification, never a medical command.
  if (/^(?:yes(?: please)?|no(?: thanks)?|show me|inspect them together|compare them)$/.test(t) && s.motherQuestion === 'unoffered' && !s.pendingChoice) {
    return { state, output: { lines: ['Which records would you like to inspect? No comparison is pending. Name a source, or open JOURNAL to see the observations available to this session.'], links: [], code: 'notice', truth: 'system' } };
  }
  return undefined;
}
