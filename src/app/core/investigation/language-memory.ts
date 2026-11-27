import type { GameState } from '../models';
import { PLAIN_FAMILIES } from '../interpretation/plain-language/author-pack';
import { PUBLIC_PERSONNEL } from '../content/corporate-records';
import { fileById } from '../content/record-registry';
import { canRead } from '../engine/story/continuation';
import { disclosureAllowed } from '../engine/conversation/mother-conversation';
export interface LanguageMemory {
 depth:'plain'|'technical';lastPerson?:string;lastLocation?:'headquarters'|'annex'|'massachusetts';lastService?:string;lastRecord?:string;
 lastFamily?:string;lastSources:string[];recentIntents:string[];
 pendingSource?:{family:string;ids:string[];person?:string};reportPreviewReady?:boolean;
 peopleSeen?:string[];placesSeen?:string[];
}
export const initialLanguage = ():LanguageMemory=>({depth:'plain',lastSources:[],recentIntents:[]});
export const reportPermitted=(s:GameState):boolean=>!!s.scenario&&!s.scenario.outcome&&!s.scenario.pendingChoice&&['closure-compared','notifications-traced'].every(e=>s.scenario!.events.includes(e as 'closure-compared'|'notifications-traced'));
export function sourcePermitted(s:GameState,id:string):boolean {
 const f=fileById(id);return f?canRead(s,f)&&(!f.locked||s.archive006Recovered):/^(?:INFO|LOG):00[1-8]$/.test(id)||id==='STATUS';
}
export function restoreLanguage(s:GameState,value:unknown):LanguageMemory|undefined {
 if(!value||typeof value!=='object')return undefined;
 const v=value as Partial<LanguageMemory>,m=initialLanguage();m.depth=v.depth==='technical'?'technical':'plain';
 if(PUBLIC_PERSONNEL.some(p=>p.id===v.lastPerson))m.lastPerson=v.lastPerson;
 if(Array.isArray(v.peopleSeen))m.peopleSeen=[...new Set(v.peopleSeen.filter(id=>PUBLIC_PERSONNEL.some(p=>p.id===id)))];
 if(Array.isArray(v.placesSeen))m.placesSeen=[...new Set(v.placesSeen.filter(id=>['headquarters','annex','massachusetts'].includes(id)))];
 if(['headquarters','annex','massachusetts'].includes(v.lastLocation??''))m.lastLocation=v.lastLocation;
 if(/^00[1-8]$/.test(v.lastService??''))m.lastService=v.lastService;
 if(v.lastRecord&&sourcePermitted(s,v.lastRecord))m.lastRecord=v.lastRecord;
 const family=PLAIN_FAMILIES.find(f=>f.id===v.lastFamily&&disclosureAllowed(s,f.gate));
 if(family)m.lastFamily=family.id;
 m.lastSources=Array.isArray(v.lastSources)?v.lastSources.filter(id=>typeof id==='string'&&sourcePermitted(s,id)).slice(0,12):[];
 m.recentIntents=Array.isArray(v.recentIntents)?v.recentIntents.filter(i=>PLAIN_FAMILIES.some(f=>f.intent===i)).slice(-8):[];
 const p=v.pendingSource,offer=p&&PLAIN_FAMILIES.find(f=>f.id===p.family&&disclosureAllowed(s,f.gate));
 if(offer&&Array.isArray(p.ids)&&p.ids.length<=12&&p.ids.every(id=>sourcePermitted(s,id))&&!s.scenario?.pendingChoice&&!s.scenario?.outcome)
  m.pendingSource={family:offer.id,ids:p.ids,...(PUBLIC_PERSONNEL.some(e=>e.id===p.person)?{person:p.person}:{})};
 if(v.reportPreviewReady===true&&reportPermitted(s))m.reportPreviewReady=true;
 return m;
}
