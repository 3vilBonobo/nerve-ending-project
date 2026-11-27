import type { GameState, Interpretation, Transition } from '../../models';
import { PLAIN_FAMILIES, type PlainFamily } from '../../interpretation/plain-language/author-pack';
import { recognizePlain, plainFamily, plainKey } from '../../interpretation/plain-language/recognition';
import { PUBLIC_PERSONNEL, publicPersonnelLines } from '../../content/corporate-records';
import { fileById, FILES } from '../../content/record-registry';
import { canRead } from '../story/continuation';
import { scenarioInteraction, nonActionDiscussion } from '../scenario/scenario';
import { sourceComparison } from './source-comparisons';
import { inspectFile } from '../game';
import { serviceDetails, serviceLog, serviceRegistry } from '../services/services';
import { disclosureAllowed } from './mother-conversation';
import { initialLanguage, reportPermitted, sourcePermitted, type LanguageMemory } from '../../investigation/language-memory';
import { fileObservation, observeSource, serviceObservation, comparisonReady, routingReady, SourceFact } from '../../investigation/observations';
import { journalSummary, investigationHint, hintObjective } from '../../investigation/investigation-journal';
import { declinesComparison } from '../../investigation/comparison-offers';

const idOf=(source:string):string|undefined=>FILES.find(f=>f.id===source||f.path===source)?.id??(/^(INFO|LOG) 00[1-8]$/.test(source)?source.replace(' ',':'):source==='STATUS'?'STATUS':undefined);
const family=(id:string)=>plainFamily('ne12_'+id)!;
function sourceIds(s:GameState,f:PlainFamily):string[]{
 const literal=f.sources.flatMap(source=>idOf(source)?[idOf(source)!]:[]);
 const dynamic=f.sources.some(source=>source.startsWith('dynamic:'))?(s.language?.lastSources??s.conversation?.lastFactual?.output.links.map(l=>l.fileId)??[]):[];
 return [...new Set([...literal,...dynamic])].filter(id=>sourcePermitted(s,id)).slice(0,12);
}
const personIn=(input:string)=>PUBLIC_PERSONNEL.find(p=>plainKey(input).includes(plainKey(p.name.replace(/^Dr\. /,'')))||p.id==='P007'&&/\be lin\b/.test(plainKey(input)));
const has=(s:GameState,event:string)=>s.scenario!.events.includes(event as 'closure-compared');
// Facts here describe what the authored short answer actually states. A link alone exposes no facts.
const plainFacts: Record<string, readonly SourceFact[]> = {
 ne12_006_why_running: ['closure-006', 'running-006'],
 ne12_which_stopped: ['running-006'],
 ne12_006_call: ['destination-214'],
 ne12_did_anyone_answer: ['unacknowledged'],
 ne12_what_happened_2001: ['closure-006'],
};
function readSources(s:GameState,ids:readonly string[],facts:readonly SourceFact[]):GameState{
 for(const id of ids){
  if(!sourcePermitted(s,id))continue;
  const match=id.match(/^(INFO|LOG):(00[1-8])$/);
  const observation=match?serviceObservation(match[1] as 'INFO'|'LOG',match[2]):id==='STATUS'?serviceObservation('STATUS'):fileObservation(id);
  if(observation)s=observeSource(s,{...observation,facts:observation.facts.filter(fact=>facts.includes(fact))});
 }
 return s;
}
/** Writer-authored copy and source callbacks; all progress delegates to the existing scenario reducer. */
export function humanLanguage(state:GameState,input:string,predicted?:Interpretation):Transition|undefined{
 if(!state.scenario)return undefined;
 const t=plainKey(input),c=state.scenario,m:LanguageMemory={...initialLanguage(),...state.language,lastSources:[...(state.language?.lastSources??[])],recentIntents:[...(state.language?.recentIntents??[])]};
 const lastRecord=m.lastRecord??state.lastFileId;
 if(state.serviceClarification&&/^00[1-8]$/.test(t))return undefined;
 if(/restart|restarted|reboot|boot back up/.test(t)&&(/\b006\b/.test(t)||m.lastService==='006'))return undefined;
 if(has(state,'clinical-approved')&&/dont believe|not anna|your guess/.test(t))return undefined;
 if(/^\d+$/.test(t)){
  const choice=state.pendingClarification?.interpretation.choices?.[Number(t)-1];
  const chosen=choice?.intent.startsWith('q_plain_')?PLAIN_FAMILIES.find(f=>f.intent===choice.intent&&disclosureAllowed(state,f.gate)):undefined;
  if(chosen)return humanLanguage({...state,pendingClarification:undefined},chosen.examples[0]);
  if(state.pendingClarification)return undefined;
  return {state,output:{lines:['No numbered question is waiting. Which person, record or service do you mean?'],links:[],code:'notice',truth:'system'}};
 }
 // Exact clinical decisions and old explicit review controls keep their existing guarded path.
 if(/\bjoke\b/.test(t))return undefined;
 // A public service number never authorizes linking an employee to a patient/site.
 if(!has(state,'clinical-approved')&&/006.*site 6|site 6.*006|006.*connected to (?:her|anna)|secret patient|search (?:her|his) medical/.test(t)){
  return {state:/\b006\b/.test(t)?{...state,language:{...m,lastService:'006'}}:state,output:{lines:['The public service register does not establish a patient identity or a protected location. This connection cannot release a medical record from a guessed name or number.'],links:[],code:'notice',truth:'record'}};
 }
 if(/^(?:can|could) you (?:search|show|read) (?:the )?service log$/.test(t)&&m.lastService)return serviceLog(state,m.lastService);
 if(/show.*patient.*private|access.*private.*patient/.test(t))return undefined;
 if(/which one of us|who (?:is|was) (?:julian kell|evelyn lin|dr helen marsh)/.test(t))return undefined;
 if(/^(?:check report|sign marsh|sign navarro|verify patel|show alternatives)$/i.test(input.trim()))return undefined;
 if(/\b(?:sudo|root|delete|grant.*access|separation witness|confirm operation)\b/.test(t))return undefined;
 if(/who maintains.*records system|exact street address|n series|departments.*meridian|meridian history|facilities does meridian|what.*(?:kell|lin).*job/.test(t))return undefined;
 if(/^(?:REPORT DISCREPANCY|REPORT THE DISCREPANCY|PLEASE REPORT THIS DISCREPANCY)$/i.test(input.trim()))return undefined;
 if(/^(?:confirm operation|maintain support|submit separation witness|cancel|defer decision|resume review|resume investigation|trace notifications|compare services|show signatures|review risks|review adaptive reference|review fallbacks|request clinical review|request independent review|run blind controls|view raw comparison|repeat controls)$/.test(t))return undefined;
 if(/^(?:open|read|search|info|log|status|help|dir|ls|cd|recover|diag|clear|cls)\b/.test(t)&&!/^search (?:her|his) medical/.test(t))return undefined;
 if(/^(?:(?:can|could|would) you |please )?(?:request|review|run|contact|call|tell the doctors|compare survival|compare raw|compare risk)\b/.test(t)&&!/report|record|source|notice|file|whats|what is/.test(t))return undefined;
 if(/^(?:why not call a doctor|who signed this|who authorized this|what do other people lose)$/.test(t)&&has(state,'translation-reviewed'))return undefined;
 if(c.outcome&&/anna.*alive|wait|change.*mind|choose|continuation|severance/.test(t))return scenarioInteraction(state,'Is Anna alive?');
 const context={...state,lastRecord,lastPerson:m.lastPerson,lastLocation:m.lastLocation,lastService:m.lastService??state.lastTopic?.match(/^service-(00[1-8])$/)?.[1],scenarioEvents:c.events,scenarioVersion:'1.0' as const};
 const literal=recognizePlain(input,context);
 // Existing 05/06 semantic meanings retain their original bounded dispatcher.
 // A label alone must not issue hints, read records, or replace outcome handling.
 let f=literal??(predicted?.intent.startsWith('q_plain_')?recognizePlain(input,context,predicted):undefined);
 const semanticOnly=!literal&&!!f&&predicted?.method==='semantic';
 const answer=(f:PlainFamily,lines:string[],ids=sourceIds(state,f),next=state,options:{offer?:boolean;factual?:boolean;person?:string;record?:string;notice?:boolean;facts?:readonly SourceFact[]}={}):Transition=>{
  ids=ids.filter(id=>sourcePermitted(next,id));if(!nonActionDiscussion(input))next=readSources(next,ids,options.facts??plainFacts[f.id]??[]);
  const memory={...m,...next.language,lastSources:options.factual===false?m.lastSources:ids,recentIntents:[...m.recentIntents,f.intent].slice(-8)};
  if(options.factual!==false){memory.lastFamily=f.id;memory.lastRecord=options.record??ids.find(id=>fileById(id))??lastRecord;}
  const person=options.person??personIn(input)?.id;if(person)memory.lastPerson=person;
  if(f.id==='ne12_where_meridian')memory.lastLocation='headquarters';
  if(/annex|2001/.test(f.id))memory.lastLocation='annex';
  if(f.id==='ne12_massachusetts_facilities')memory.lastLocation='massachusetts';
  if(memory.lastPerson)memory.peopleSeen=[...new Set([...(memory.peopleSeen??[]),memory.lastPerson])];
  if(memory.lastLocation)memory.placesSeen=[...new Set([...(memory.placesSeen??[]),memory.lastLocation])];
  if(/006|ext214|003_vs_006|did_anyone_answer/.test(f.id))memory.lastService='006';
  if(options.offer!==false&&f.offer&&ids.length&&!next.scenario!.pendingChoice&&!next.scenario!.outcome&&!next.scenario!.pendingReadOnlyOffer)
   memory.pendingSource={family:f.id,ids,...(person?{person}:{})};
  if(next.scenario!.pendingChoice||next.scenario!.outcome)memory.pendingSource=undefined;
  const links=ids.flatMap(id=>{const source=fileById(id);return source?[{fileId:id,label:source.path}]:[];});
  return {state:{...next,language:memory,pendingClarification:undefined,lastIntent:f.intent,lastTopic:f.gate!=='public'?'case-human-'+f.id:/006|ext214|003_vs_006/.test(f.id)?'service-006':'human:'+f.id},output:{lines,links,code:options.notice?'notice':'ok',truth:'record'},resolvedInterpretation:{intent:f.intent,provider:semanticOnly?'browser-ai':'fallback',method:semanticOnly?'semantic':'deterministic',needsClarification:!!options.notice},dialogue:{variantId:'human:'+f.id,intent:f.intent,profile:has(next,'welfare-compared')?'MOTHER':'RECORDS',modifiers:['plain-language'],conditions:{gate:f.gate,gateSatisfied:disclosureAllowed(next,f.gate),questionCount:null,previousIntent:state.lastIntent??null,previousFileId:state.lastFileId??null}}};
 };
 const profile=(person:string):Transition|undefined=>{
  const p=PUBLIC_PERSONNEL.find(p=>p.id===person);if(!p)return undefined;
  const r=answer(family('staff_more'),publicPersonnelLines([p]),['work-directory'],state,{person:p.id,offer:false});
  r.output.lines.push('Source: public work profile '+p.id+'.');return r;
 };
 const original=(ids:string[],person?:string):Transition|undefined=>{
  if(person)return profile(person);
  const id=ids.find(id=>sourcePermitted(state,id));if(!id)return undefined;
  const match=id.match(/^(INFO|LOG):(00[1-8])$/);
  const r=match?(match[1]==='LOG'?serviceLog(state,match[2]):serviceDetails(state,match[2])):id==='STATUS'?serviceRegistry(state):inspectFile(state,id);
  const summary=id==='company'?family('annex_place').plain:id==='call'?family('006_call').plain:id==='NE-106'?family('doctor_plain').plain:undefined;
  if(summary&&r.output.code==='ok')r.output.lines=[summary,...r.output.lines];
  r.state={...r.state,language:{...m,lastSources:[id],lastRecord:fileById(id)?id:lastRecord,pendingSource:undefined}};return r;
 };
 const compare=(kind:'closure'|'notifications'):Transition|undefined=>{
  if(kind==='notifications'&&!has(state,'closure-compared'))return answer(family('003_vs_006'),[family('003_vs_006').plain,'The closure and service observations can be examined first.'],['INFO:003','INFO:006'],state,{offer:false});
  const r=scenarioInteraction(state,kind==='closure'?'COMPARE SERVICES':'TRACE NOTIFICATIONS');if(!r)return undefined;
  if(!r.state.scenario!.events.includes(kind==='closure'?'closure-compared':'notifications-traced'))return r;
  const key=kind==='closure'?'after_contradiction':'003_vs_006',ids=kind==='closure'?['authorization','INFO:006']:['call','maintenance','LOG:003','LOG:006'];
  const result=answer(family(key),[family(key).plain,kind==='closure'?'Compared sources: the closure filing dated 18 September 2001; the controller observation from 6 November 2003 at 02:14.':'The old desk is the saved destination. No acknowledgement is recorded; that does not prove a phone rang.'],ids,r.state,{offer:false});
  result.state={...result.state,language:{...result.state.language!,pendingSource:{family:family(key).id,ids}}};return result;
 };
 const preview=():Transition=>{
  return scenarioInteraction(state,'REPORT DISCREPANCY')!;
 };
 const priorComparison=sourceComparison(state,input);
 if(priorComparison && c.pendingReadOnlyOffer && declinesComparison(t))return priorComparison;
 if(priorComparison&&priorComparison.state.scenario!.events.includes('closure-compared')&&!has(state,'closure-compared'))return compare('closure');
 if(priorComparison&&priorComparison.state.scenario!.events.includes('notifications-traced')&&!has(state,'notifications-traced'))return compare('notifications');
 if(priorComparison?.state.scenario?.pendingReadOnlyOffer)return priorComparison;
 if(/^(?:actually )?(?:show|put|compare|look at) (?:them|those two|these two).*(?:together)?$/.test(t)&&comparisonReady(c)&&!nonActionDiscussion(input))return compare(has(state,'closure-compared')&&routingReady(c)?'notifications':'closure');
 if(/^(?:send (?:the )?report|yes send (?:the )?report|submit (?:the |this )?report|please send (?:the )?report)$/.test(t)){
  if(!m.reportPreviewReady||!reportPermitted(state))return preview();
  return scenarioInteraction(state,'SEND REPORT')!;
 }
 if(/^(?:do not|dont|no|please dont).*(?:report|send|doctor)|^no thanks$/.test(t)&&!c.pendingReadOnlyOffer){
  return answer(family('report_send'),['Nothing has been sent. You can keep reading the permitted records.'],[],{...state,language:{...m,reportPreviewReady:undefined,pendingSource:undefined}},{offer:false,factual:false});
 }
 if(/^(?:yes(?: please)?|show me|go ahead|okay|ok|sure|put them together|show me what you mean|actually show them together|compare those two|look at them together)$/.test(t)){
  if(c.pendingChoice||c.motherQuestion==='offered'||c.motherQuestion==='awaiting-answer')return undefined;
  if(c.pendingReadOnlyOffer)return compare(c.pendingReadOnlyOffer==='closure-comparison'?'closure':'notifications');
  if(m.pendingSource){
   const previous=plainFamily(m.pendingSource.family);
   if(previous&&disclosureAllowed(state,previous.gate)){
    if(previous.offer?.includes('compare')||/006_why_running|what_is_wrong/.test(previous.id))return compare(/notification|003_vs_006|006_call|did_anyone/.test(previous.offer??previous.id)?'notifications':'closure');
    if(previous.offer==='preview_readonly_integrity_report')return preview();
    return original(m.pendingSource.ids,m.pendingSource.person);
   }
  }
 }
 if(/^(?:more detail|more details|technical detail|technical details|tell me more|explain more)$/.test(t)){
  const previous=plainFamily(m.lastFamily);if(previous&&disclosureAllowed(state,previous.gate)){
   const editorial=/give_hint|talk_plain|which_one|joke_reaction|report_send/.test(previous.id);
   return answer(previous,[editorial?previous.plain:previous.more],m.lastSources,state,{offer:false});
  }
 }
 if(/^(?:show (?:the )?original|show (?:me )?(?:his|her) (?:job|profile)|can i (?:read the notice|see the messages|see the doctors report))$/.test(t)){
  if(/his|her/.test(t)&&m.lastPerson)return profile(m.lastPerson);
  const ids=/notice/.test(t)?['company']:/messages/.test(t)?['call']:/doctors report/.test(t)?['NE-106']:m.lastSources.length?m.lastSources:lastRecord?[lastRecord]:[];
  return original(ids);
 }
 if(!f&&personIn(input)&&/\bwho\b|work|role|job/.test(t))return profile(personIn(input)!.id);
 if(!f&&m.lastPerson&&/same person|his job|her job|did he know|what.*her group|what.*his group/.test(t)){
  const p=PUBLIC_PERSONNEL.find(p=>p.id===m.lastPerson)!;
  if(/know/.test(t))return answer(family('someone_lying'),[family('someone_lying').plain],m.lastSources,state,{offer:false});
  return answer(family('staff_more'),[p.name+' — '+p.role+'.',p.profile,'A public work role does not establish private knowledge or relationships.'],['work-directory'],state,{person:p.id});
 }
 if(!f)return undefined;
 if(f.id==='ne12_funny_smart')return undefined;
 if(!disclosureAllowed(state,f.gate))return answer(f,['That information is not available through this connection’s current permissions. I can show the public records already available.'],[],state,{offer:false,notice:true,factual:false});
 if(f.id==='ne12_who_is_anna')return answer(f,['Anna Voss — Head Researcher, Advanced Neural Interfaces.',f.plain],undefined,state,{person:'P025'});
 if(/^(?:is|was|does)\b/.test(t)&&/still running|still working|still active/.test(t)&&context.lastService==='006')return answer(f,['The retained controller observation reports Service 006 running on 6 November 2003 at 02:14. It is a dated observation, not a new reading from today.'],['INFO:006'],state,{offer:false,facts:['running-006']});
 if(f.id==='ne12_where_meridian')return answer(f,['Meridian’s main office is in Providence, Rhode Island. Its public company profile also mentions technical engineering and calibration facilities in Massachusetts.']);
 if(f.id==='ne12_massachusetts_facilities')return answer(f,['The public company profile mentions technical engineering and calibration facilities in Massachusetts. It does not provide a complete building directory or individual street addresses.']);
 if(f.id==='ne12_which_one'){
  if(m.lastPerson){const p=PUBLIC_PERSONNEL.find(p=>p.id===m.lastPerson)!;return answer(family('people_vs_place'),/where/.test(t)?[family('people_vs_place').plain]:[p.name+' — '+p.role+'.',p.profile],['work-directory'],state,{person:p.id});}
  if(context.lastService)return answer(family('006_location'),[family('006_location').plain],['INFO:006'],state,{offer:true});
  return answer(f,['Which person, place or record do you mean?'],[],state,{offer:false,notice:true});
 }
 if(/who_signed|who_el_in/.test(f.id)){
  const record=/kell|kelly/.test(t)?'authorization':/lin|handover|memo/.test(t)?'maintenance':lastRecord;
  if(!record||!sourcePermitted(state,record))return answer(f,['Which record do you mean?'],[],state,{offer:false,notice:true});
  const known=record==='authorization'?'P006':record==='maintenance'?'P007':undefined;
  const p=PUBLIC_PERSONNEL.find(p=>p.id===known);
  if(p)return answer(record==='maintenance'?family('who_el_in'):family('who_signed'),[record==='authorization'?'The closure filing names J. Kell. The public directory lists Julian Kell, whose job included coordinating the 2001 closures. Neither record establishes what he personally knew.':family('who_el_in').plain],[record,'work-directory'],state,{person:p.id,record});
  const author=fileById(record)?.author;return answer(f,[author?'This record credits '+author+'.':'This copy does not identify its author.'],[record],state,{record});
 }
 if(/staff_more|people_vs_place/.test(f.id)){
  const p=PUBLIC_PERSONNEL.find(p=>p.id===m.lastPerson);
  return p?answer(f,[p.name+' — '+p.role+' / '+p.department+' / '+p.dates+'.',f.plain],['work-directory'],state,{person:p.id}):answer(f,['Which employee do you mean?'],[],state,{offer:false,notice:true});
 }
 if(f.id==='ne12_source_explain'||f.id==='ne12_date_explain'){
  const ids=m.lastSources.length?m.lastSources:state.conversation?.lastFactual?.output.links.map(l=>l.fileId)??(lastRecord?[lastRecord]:[]);
  const lines=ids.filter(id=>sourcePermitted(state,id)).map(id=>fileById(id)?fileById(id)!.title+' — '+fileById(id)!.modified+'; '+fileById(id)!.path:/^(INFO|LOG):/.test(id)?'INFO '+id.slice(-3)+' / LOG '+id.slice(-3)+' — retained observation, 06 November 2003 at 02:14.':id+' — retained observation, 06 November 2003 at 02:14.');
  return answer(f,[f.plain,...(lines.length?lines:['Which earlier factual answer would you like to check?'])],ids,state,{offer:false,notice:!lines.length,factual:false});
 }
 if(f.id==='ne12_talk_plain'||f.id==='ne12_repetition_complaint'){
  const previous=plainFamily(m.lastFamily);
  if(previous&&previous.id!==f.id&&disclosureAllowed(state,previous.gate))return answer(previous,[f.id==='ne12_talk_plain'?f.plain:'Let me address the specific question rather than repeat a description.',previous.plain],m.lastSources,state,{offer:false});
  return answer(f,['Which part would you like clarified: the person, the place, or the reason?'],[],state,{offer:false,notice:true,factual:false});
 }
 if(/what_have_i_found|give_hint|this_is_boring|which_record_matters/.test(f.id)){
  const objective=hintObjective(state),level=(c.hints?.objective===objective?c.hints.level:0)+1;
  const humanHint=has(state,'notifications-traced')&&!has(state,'audit-accepted')?'You can ask someone at Meridian to check the records that do not agree. I can show you a report before anything is sent.':investigationHint(state,Math.min(3,level))[0];
  const summary=f.id==='ne12_what_have_i_found'?journalSummary(state).slice(0,2):[];
  let result=answer(f,[f.plain,...summary,humanHint],[],{...state,scenario:{...c,hints:{objective,level:Math.min(3,level)}}},{factual:false,offer:false});
  if(comparisonReady(c)&&!has(state,'closure-compared'))result.state.scenario={...result.state.scenario!,pendingReadOnlyOffer:'closure-comparison'};
  else if(routingReady(c)&&has(state,'closure-compared')&&!has(state,'notifications-traced'))result.state.scenario={...result.state.scenario!,pendingReadOnlyOffer:'notification-comparison'};
  return result;
 }
 if(/report_send|after_notifications/.test(f.id))return preview();
 if(f.id==='ne12_what_is_report')return answer(f,[f.plain,f.more],['authorization','call'],state,{offer:reportPermitted(state)});
 if(f.id==='ne12_who_will_answer')return answer(f,[has(state,'human-read')?'An authenticated human review has been recorded.':has(state,'audit-accepted')?'The report was accepted for checking, but no human read is yet confirmed.':'No report has been submitted in this session.',f.plain],[],state,{offer:false});
 if(/compare_simple|what_is_wrong/.test(f.id)){
  if(comparisonReady(c)&&/put|compare|show.*difference|look.*together|line up|show.*changed/.test(t)&&!nonActionDiscussion(input))return compare(m.lastService==='006'&&has(state,'closure-compared')&&routingReady(c)?'notifications':'closure');
  return answer(f,[f.plain],[],state,{offer:false,notice:!comparisonReady(c)});
 }
 if(/006_why_running|which_stopped/.test(f.id)){
  const existing=sourceComparison(state,input);
  if(existing?.state.scenario?.events.includes('closure-compared')&&!nonActionDiscussion(input))return compare('closure');
  const r=answer(f,[f.plain,f.more]);
  if(comparisonReady(r.state.scenario!)&&!has(r.state,'closure-compared'))r.state.scenario={...r.state.scenario!,pendingReadOnlyOffer:'closure-comparison'};
  return r;
 }
 if(/006_call|003_vs_006|did_anyone_answer|ext214/.test(f.id)){
  if(/compare|what did 003.*do|what.*003.*have to do/.test(t)&&has(state,'closure-compared')&&!nonActionDiscussion(input))return compare('notifications');
  const r=answer(f,[f.plain]);
  if(has(r.state,'closure-compared')&&routingReady(r.state.scenario!)&&!has(r.state,'notifications-traced'))r.state.scenario={...r.state.scenario!,pendingReadOnlyOffer:'notification-comparison'};
  return r;
 }
 if(f.id==='ne12_joke_reaction')return answer(f,[c.pendingChoice||has(state,'welfare-compared')?'Understood. We can return to the records when you are ready.':state.terminalHistory.at(-1)?.lines.some(line=>/joke|archive clerk|triplicate/.test(line))?f.plain:'Understood.'],[],state,{factual:false,offer:false});
 if(f.id==='ne12_funny_smart'&&(c.pendingChoice||has(state,'welfare-compared')))return answer(f,[f.more],[],state,{factual:false,offer:false});
 if(f.id==='ne12_annex_closed_why'&&!m.lastLocation&&!/annex/.test(t))return answer(f,['Which office do you mean?'],[],state,{notice:true,offer:false});
 if(f.id==='ne12_unknown_code')return answer(f,[f.plain],[],state,{offer:false});
 if(f.id==='ne12_anna_where_early'&&has(state,'clinical-approved')&&/alive/.test(t))return scenarioInteraction(state,'Is Anna alive?');
 return answer(f,[f.plain]);
}
