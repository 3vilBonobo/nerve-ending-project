import type { Interpretation, QueryContext } from '../../models';
import { PLAIN_FAMILIES, type PlainFamily } from './author-pack';
import { normalizeWords } from '../normalization';
export const plainKey = normalizeWords;
const exact = new Map(PLAIN_FAMILIES.flatMap(f=>f.examples.map(s=>[plainKey(s),f.id] as const)));
export const plainFamily = (id:string|undefined):PlainFamily|undefined => PLAIN_FAMILIES.find(f=>f.id===id);
/** Recognition describes a subject. It never authorizes a review or accepts a choice. */
export function recognizePlain(input:string, context:QueryContext = {}, predicted?:Interpretation):PlainFamily|undefined {
 const t=plainKey(input), byId=(id:string)=>plainFamily('ne12_'+id);
 if(/0417|bridge 02|authori[sz]ation code|identifier/.test(t))return undefined;
 const known=exact.get(t);if(known)return plainFamily(known);
 if(/difference.*shutdown report.*current status|who maintains.*records system/.test(t))return undefined;
 if(/^(?:help|dir|ls|cd|open|read|search|info|log|status|recover|diag|clear|cls)\b/.test(t))return undefined;
 // A named place/person wins over remembered service context. Only an actual
 // service pronoun or elliptical service question inherits that context.
 if(/\b(?:where|which city)\b.*\b(?:meridian|headquarters)\b/.test(t)&&!/equipment|device|service|006/.test(t))return byId('where_meridian');
 const service=/\b006\b|continuity/.test(t)||context.lastService==='006'&&!/\b00[1-8]\b/.test(t)&&/\bit\b|\bits\b|that service|this service|^who uses it$|^still running$/.test(t);
 // Clinical question shapes select an explanation; disclosure is checked again by the reducer.
 if(/\b(?:unplug|disconnect|switch.*off|reducing.*support)\b/.test(t)&&/her|anna|treat|machine/.test(t))return byId('why_cant_unplug');
 if(/adaptive|shared calibration|neural model|machine.*learn/.test(t))return byId('what_is_adaptive');
 if(/other (?:people|patients)|everyone.*(?:die|dies)|clinics|hospitals/.test(t)&&/depend|hurt|die|risk|connect|stops?|turn|use/.test(t))return byId('other_patients_plain');
 if(/copy.*(?:software|it|reference)|back ?up|spare machine|freeze it/.test(t))return byId('backup_plain');
 if(/hurting her|hurt her|suffer|distress|cure worse|cruel/.test(t)||context.scenarioEvents?.includes('welfare-compared')&&/still doing it/.test(t))return byId('is_this_hurting');
 if(/words.*(?:hers|her)|putting words|signal.*(?:mean|real)|she.*(?:say|talk)|made it up/.test(t)||context.scenarioEvents?.includes('translation-reviewed')&&/consent/.test(t))return byId('signal_plain');
 if(/decid.*(?:kill|dies)|have to kill|my choice|agreeing to|leave without choos|saying yes|dont do anything/.test(t))return byId('final_plain');
 if(/(?:report|it).*(?:read|received)|real person.*read|who.*(?:answer|explain).*still active/.test(t))return byId('who_will_answer');
 if(/(?:offices?|building).*clos|clos.*(?:office|building)/.test(t)&&!service)return byId('annex_place');
 if(context.lastPerson==='P025'&&/where.*she|where did.*go/.test(t))return byId('anna_where_early');
 if(/(?:where|which city).*(?:office|headquarters)/.test(t))return byId('where_meridian');
 if(/(?:wasnt|was not).*clos|hold on.*clos/.test(t)&&context.lastService==='006')return byId('006_why_running');
 if(/secret password|supposed to mean/.test(t))return byId('unknown_code');
 if(/source|how do you know|how did you know|who said|\boriginal\b|where did you get/.test(t)&&!/original experiment|original consent/.test(t))return byId('source_explain');
 if(/more detail|technical detail|tell me more|show the original/.test(t))return undefined;
 if(/ordinary words|plain (?:words|english|language)|less jargon|not technical|speak english|explain.*simply/.test(t))return byId('talk_plain');
 if(/didnt answer|not what i (?:asked|meant)|repeat.*(?:yourself|same)|same.*(?:again|answer)|keep saying/.test(t))return byId('repetition_complaint');
 if(/what.*(?:discovered|found|know so far)|losing track|summari[sz]e.*(?:found|investigation)|still unknown/.test(t))return byId('what_have_i_found');
 if(/\bhint\b|\bstuck\b|why should i care|what (?:should|can|do) i (?:do|try|ask)|what (?:can|do) i do with|^(?:can|could) (?:someone|somebody) investigate (?:this|it|these records)$/.test(t))return byId('give_hint');
 if(/\b(?:boring|bored)\b|nothing.*happen|going nowhere/.test(t))return byId('this_is_boring');
 if(/^(?:ha\s*){2,}|^lol\b/.test(t))return byId('joke_reaction');
 if(/report|referral|complaint|flag.*records|tell someone|someone.*(?:check|look into|responsible)/.test(t)&&!/closure report|service report|qa report|technical report|staff report/.test(t))return byId(/what|how|would|happens|mean/.test(t)?'what_is_report':'report_send');
 if(/doctor|physician|care team|marsh/.test(t)&&!/call|contact|request.*review/.test(t))return byId('doctor_plain');
 if(/\banna\b|\bvoss\b|head researcher/.test(t)) {
  if(/consent|agree|forced|volunteer|sign up/.test(t))return byId('anna_consent_plain');
  if(/patient|injur|experiment|accident|connected|what happened/.test(t))return byId('anna_briefly');
  if(/where|go|after 1996|still work|alive|end up/.test(t))return byId('anna_where_early');
  if(/who|role|work|research/.test(t))return byId('who_is_anna');
 }
 if(/who.*(?:sign|wrote|author)|\bkell\b|\bkelly\b/.test(t))return byId('who_signed');
 if(/\be lin\b|\bevelyn lin\b|shift handover|staff memo/.test(t)&&/who|job|work|wrote|coordinator/.test(t))return byId('who_el_in');
 if(/historical technical operations/.test(t))return byId('departments_where');
 if(/\b003\b.*\b006\b|\b006\b.*\b003\b|router.*monitor/.test(t)||/\b003\b/.test(t)&&context.lastService==='006')return byId('003_vs_006');
 if(service) {
  if(/where|which (?:room|building)|location|hardware/.test(t))return byId('006_location');
  if(/call|alert|message|phon/.test(t))return byId('006_call');
  if(/who|benefit|using|operate/.test(t))return byId(/responsib|department|owner|maintain|warnings/.test(t)?'006_owner':'006_who_uses');
  if(/still|closed|closure|shut|retir|off/.test(t))return byId('006_why_running');
  if(/what|function|purpose|explain/.test(t))return byId('what_is_006');
 }
 if(/\b003\b.*\b006\b|\b006\b.*\b003\b|router.*monitor/.test(t))return byId('003_vs_006');
 if(/214|night desk/.test(t))return byId(/answer|pick up|rang|ring|hear|acknowledg/.test(t)?'did_anyone_answer':'ext214');
 if(/acknowledg|phone.*rang|(?:anyone|someone).*?(?:answer|pick up)/.test(t))return byId('did_anyone_answer');
 if(/0417|bridge 02|authori[sz]ation code|identifier/.test(t))return byId('unknown_code');
 if(/\b(?:compare|comparison)\b|put.*(?:together|next to)|what.*(?:match|difference)/.test(t)&&!/clinical|survival|distress|blind|neural|welfare|risk|adaptive/.test(t))return byId('compare_simple');
 if(/massachusetts|other (?:offices|buildings)|labs.*providence/.test(t))return byId('massachusetts_facilities');
 if(/annex|that office|old office|that building/.test(t))return byId(/why|cause|leave/.test(t)?'annex_closed_why':'annex_place');
 if(/(?:what|happened|changed).*2001|september.*2001/.test(t))return byId('what_happened_2001');
 if(/where.*(?:meridian|offices|headquarters)|which city/.test(t))return byId('where_meridian');
 if(/founder|founded|started meridian|who.*company.*(?:start|build)/.test(t))return byId('who_founded');
 if(/(?:meridian|company).*(?:still|open|closed|shut|operat|business)/.test(t))return byId('company_alive');
 if((/what.*(?:company|meridian)|what kind.*business/.test(t))&&!/product|make|sell|histor|department|facilit/.test(t))return byId('what_is_it');
 if(/c 14|c14|bedside monitor/.test(t))return byId(/where|ward|hospital|using|replaced|location/.test(t)?'monitor_location':'monitor_c14');
 if(/equipment.*(?:inventory|list)|serial|all.*(?:recorders|devices)|list.*(?:c 20|machines)/.test(t))return byId('equipment_list');
 if(/who.*(?:fix|repair|maintain|engineer)/.test(t))return byId('who_owns_product');
 if(/product|what.*(?:make|sell)|what.*machines.*(?:use|do)|c series|r series|n series/.test(t))return byId('products_plain');
 if(/hidden|restricted|private|medical file|medical record/.test(t))return byId('hidden_records');
 if(/\bfile\b.*(?:missing|unavailable)|catalogue|index entry/.test(t))return byId('odd_pointer');
 if(/lie|lying|fake|cover.*up|trust|believe/.test(t))return byId('someone_lying');
 if(/where.*(?:files|employee list|staff list)|how.*search/.test(t))return byId('how_to_search');
 if(/what.*(?:do here|start|explore|program)|where.*(?:start|begin)/.test(t))return byId('start_where');
 if(/where (?:is|was) (?:it|she|he)|what about (?:her|him)|who is she|which one|other one/.test(t))return byId('which_one');
 const candidates=predicted&&!predicted.needsClarification?PLAIN_FAMILIES.filter(f=>f.intent===predicted.intent):[];
 // Broad inherited labels require an explicit subject; never guess 006 or a patient.
 if(candidates.length===1&&!['ne12_what_is_006','ne12_monitor_c14','ne12_odd_pointer'].includes(candidates[0].id))return candidates[0];
 if(predicted?.intent==='q_neconv_closure_vs_running')return byId('after_contradiction');
 if(predicted?.intent==='q_plain_source_comparison')return byId('what_is_wrong');
 return undefined;
}
export function plainInterpretation(input:string,context:QueryContext):Interpretation|undefined {
 if(context.scenarioVersion!=='1.0')return undefined;
 const f=recognizePlain(input,context);
 return f?{intent:f.intent,provider:'fallback',method:'deterministic',needsClarification:false}:undefined;
}
