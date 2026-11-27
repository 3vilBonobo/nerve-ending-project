import type { GameState, Transition } from '../models';
import type { ReadOnlyOffer } from '../state/scenario-state';
import { comparisonReady, routingReady } from './observations';

export function availableComparison(state: GameState): ReadOnlyOffer | undefined {
  const s = state.scenario;
  if (!s || s.outcome || s.pendingChoice || s.motherQuestion === 'offered' || s.motherQuestion === 'awaiting-answer') return undefined;
  if (!s.events.includes('closure-compared') && comparisonReady(s)) return 'closure-comparison';
  if (s.events.includes('closure-compared') && !s.events.includes('notifications-traced') && routingReady(s)) return 'notification-comparison';
  return undefined;
}
export function offerComparison(state: GameState): GameState {
  const offer = availableComparison(state);
  return offer ? { ...state, scenario: { ...state.scenario!, pendingReadOnlyOffer: offer } } : state;
}
export function validOffer(state: GameState, value: unknown): value is ReadOnlyOffer {
  return value !== undefined && value === availableComparison(state);
}
export const declinesComparison = (input: string): boolean => /^(?:no(?:,? (?:thanks|thank you|not yet))?|not (?:now|right now|yet)|maybe later|i want to keep reading|no comparison|(?:do not|dont|don't) compare (?:them|(?:these|those|the) (?:records|sources)))[.!?]*$/i.test(input.trim());

export const comparisonInvitation = (offer: ReadOnlyOffer): string => offer === 'closure-comparison'
  ? 'The closure and running observation differ. Would you like to compare them? Say “compare those records” or “yes”.'
  : 'Would you like to compare delivery to the removed desk? Say “compare the notification records” or “yes”.';

/** Invitations accompany evidence and relevant questions, rather than waiting
 * for a boredom prompt. Merely offering never records a finding. */
export function presentComparison(before: GameState, result: Transition, input = ''): Transition {
  const offer = availableComparison(result.state);
  if (!offer || result.output.code !== 'ok') return result;
  if (declinesComparison(input)) return result;
  const relevant = /006|continuity|notic|notif|warning|alert|night desk|214|closure|dates|going on|records/i.test(input);
  if (offer === availableComparison(before) && !relevant && before.scenario?.pendingReadOnlyOffer === result.state.scenario?.pendingReadOnlyOffer) return result;
  // A denial or hypothetical cannot be taken as agreement; do not reopen an
  // invitation immediately after an explicit refusal to compare.
  if (/\b(?:dont|do not|not asking|not requesting)\b.*\bcompar/i.test(input)) return result;
  const invitation = comparisonInvitation(offer);
  const alreadyExplained = result.output.lines.some(line => /would you like.*(?:compar|inspect)/i.test(line)) ||
    before.terminalHistory.at(-1)?.lines.includes(invitation);
  return { ...result, state: offerComparison(result.state), output: { ...result.output,
    lines: alreadyExplained ? result.output.lines : [...result.output.lines, invitation] } };
}
