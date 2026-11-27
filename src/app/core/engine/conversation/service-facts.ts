import type { GameState, Transition } from '../../models';
import { fileById } from '../../content/record-registry';
import { serviceById, SERVICE_OBSERVATION } from '../../content/service-records';
import { observeSource, fileObservation, serviceObservation } from '../../investigation/observations';
import { normal } from '../scenario/scenario-text';
import { serviceLog } from '../services/services';
import { initialLanguage } from '../../investigation/language-memory';
import { PUBLIC_PERSONNEL } from '../../content/corporate-records';
import { sourceComparison } from './source-comparisons';

/** Public 006 questions distinguish the registry, switchboard and physical-location limits. */
export function serviceFact(state: GameState, input: string): Transition | undefined {
  if (!state.scenario) return undefined;
  const t = normal(input).replace(/^wher\b/, 'where').replace(/\bslosed\b/g, 'closed');
  if (/^(?:open|read|search|info|log|status|compare|trace|report|request|call|contact|ask|stop|restart|disable|enable)\b/.test(t)) return undefined;
  const comparison = sourceComparison(state, input);
  if (comparison && comparison.state.scenario!.events.length > state.scenario!.events.length) return undefined;
  if (PUBLIC_PERSONNEL.some(p => t.includes(normal(p.name))) || /\be lin\b/.test(t)) return undefined;
  const remembered = state.language?.lastService === '006' || state.lastTopic === 'service-006' ||
    state.language?.lastSources.some(id => /^(?:INFO|LOG):006$|^call$/.test(id));
  const notifications = /\b(?:warnings?|alerts?|notifications?|calling|calls?|messages?)\b/.test(t);
  const explicitService = /\b00[1-8]\b/.exec(t)?.[0];
  if (explicitService && explicitService !== '006') return undefined;
  const subject = explicitService === '006' || /continuity monitor/.test(t) ||
    remembered && /\b(?:it|its|that service|connected device|equipment)\b/.test(t);
  const caller = notifications && (/night desk|front desk|after hours desk|office/.test(t) || remembered);
  const owner = /where is (?:the department of )?historical technical operations(?: department)?$/.test(t);
  if (!subject && !caller && !owner) return undefined;
  const service = serviceById('006')!;
  const memory = { ...initialLanguage(), ...state.language, lastService: '006' };
  // "Show the alert" requests the retained artifact, not another explanation
  // of what a monitor does. No equipment-specific payload is invented.
  if (notifications && /^(?:(?:can|could|would) you |please )?(?:show|give|display|let me see)\b/.test(t)) {
    const record = fileById('call')!;
    const log = serviceLog(state, '006');
    return { ...log, state: { ...observeSource(log.state, fileObservation('call')), language: { ...memory,
      lastSources: ['call', 'LOG:006'], lastRecord: 'call', lastFamily: undefined, pendingSource: undefined } },
      output: { ...log.output, lines: ['RETAINED ALERT / DELIVERY RECORD', record.path, `SOURCE DATE: ${record.modified}`,
        ...record.body.split('\n'), '', ...log.output.lines,
        'No equipment-specific fault message is retained here.'],
        links: [{ fileId: 'call', label: record.path }] } };
  }
  let topic: string, lines: string[], ids: string[] = [];
  let source: 'INFO' | 'LOG' = 'INFO';
  if (caller || subject && notifications) {
    const destination = /\b(?:to|sent|destination|recipient|went)\b/.test(t) && !/\bfrom\b/.test(t);
    topic = destination ? 'destination' : 'origin'; source = 'LOG'; ids = ['call', 'maintenance'];
    lines = ['NOTIFICATION / SERVICE 006',
      ...(destination ? ['SAVED DESTINATION: Night desk / extension 214.', 'ORIGIN: Service 006 / Continuity Monitor.']
        : ['ORIGIN: Service 006 / Continuity Monitor.', 'SAVED DESTINATION: Night desk / extension 214.']),
      'Queued: 18 Sep 2001. Latest attempt: 06 Nov 2003, 02:13. No acknowledgement.',
      'The desk phone was removed on 18 Sep 2001. There is no replacement destination in these records.',
      'Service 006 generated an alert: an automatic scheduled notification. No human caller or equipment-specific trigger is established.',
      'Who accepted the outstanding work after the desk closed remains unresolved.'];
  } else if (owner || /\bwhere\b|physical|equipment location/.test(t)) {
    topic = 'location'; ids = ['call'];
    lines = [owner ? `REGISTERED DEPARTMENT: ${service.department}` : 'PHYSICAL EQUIPMENT LOCATION / NOT ESTABLISHED',
      'Historical Technical Operations is a department, not an equipment address. The registry gives no physical site. EXT 214 is the notification destination.'];
  } else if (/\bwho\b|ownership|owner|using|operator/.test(t) && !caller && !/call|notif|from|origin|destination/.test(t)) {
    topic = 'ownership';
    lines = [`REGISTERED DEPARTMENT: ${service.department}`, 'No active operator is assigned to the old notification desk. The registry identifies no current equipment-specific owner.'];
  } else if (/wrong|problem|malfunction|broken|fault/.test(t)) {
    topic = 'fault-limits'; source = 'LOG';
    lines = ['SERVICE 006 / AVAILABLE FAULT EVIDENCE', 'Alerts to EXT 214 lack acknowledgement. That does not prove equipment failure or establish a diagnosis.'];
  } else if (/purpose|function|what.*(?:do|job|for)|responsib|what.*(?:kind|type).*device|what is (?:service )?006/.test(t)) {
    topic = 'purpose'; lines = [`REGISTERED FUNCTION / SERVICE 006 / ${service.name.toUpperCase()}`, 'Service 006 checks whether equipment that must keep running is still operating.', service.functions, '006 identifies a monitoring service, not a device model or equipment-specific obligation.'];
  } else if (/current|status|state|running|active|working/.test(t) && !/why|closed|closure|still|wrong/.test(t)) {
    topic = 'execution'; lines = [`RETAINED EXECUTION OBSERVATION: ${SERVICE_OBSERVATION.label}`, 'Service 006 / RUNNING.', 'Execution does not explain its closure filing or equipment location.'];
  } else return undefined;
  const observation = serviceObservation(source, '006')!;
  let next = observeSource(state, { ...observation, facts: topic === 'execution' || source === 'LOG' ? observation.facts : [] });
  if (source === 'LOG') for (const id of ids) next = observeSource(next, fileObservation(id));
  return { state: { ...next, lastTopic: 'service-006', lastIntent: 'ask_service_status', language: { ...memory,
    lastSources: [source + ':006', ...ids], lastRecord: ids[0], lastFamily: undefined, pendingSource: undefined } }, output: {
    lines: [...lines, `Source: ${source} 006 / ${SERVICE_OBSERVATION.label}.`, ...ids.map(id => fileById(id)!.path)],
    links: ids.map(id => ({ fileId: id, label: fileById(id)!.path })), code: 'ok', truth: 'record',
  }, resolvedInterpretation: { intent: 'ask_service_status', entityId: 'service-006', provider: 'fallback', method: 'deterministic', needsClarification: false },
    dialogue: { variantId: `service:006:${topic}`, intent: 'ask_service_status', profile: 'RECORDS', modifiers: [], conditions: { gate: 'public', gateSatisfied: true, questionCount: null, previousIntent: state.lastIntent ?? null, previousFileId: state.lastFileId ?? null } } };
}
