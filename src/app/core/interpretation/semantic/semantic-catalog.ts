import {BASE_SEMANTIC_CATALOG,IntentExamples} from "../base-catalog";
import {MOTHER_TOPICS} from "../conversation/mother-corpus";
import {PLAIN_FAMILIES} from '../plain-language/author-pack';
import {plainKey} from '../plain-language/recognition';
export {BASE_SEMANTIC_CATALOG} from "../base-catalog";
const authored = new Map(PLAIN_FAMILIES.flatMap(f=>f.examples.map(text=>[plainKey(text),f.intent] as const)));
const groups = new Map<string,IntentExamples>();
for(const group of [...BASE_SEMANTIC_CATALOG,...MOTHER_TOPICS.map(t=>({intent:t.intent,label:t.id.replace('neconv_','').replaceAll('_',' '),examples:[...t.examples]})),...PLAIN_FAMILIES.map(f=>({intent:f.intent,label:f.id.replace('ne12_','').replaceAll('_',' '),examples:[...f.examples]}))]) {
 for(const text of group.examples) {
  const intent=authored.get(plainKey(text))??group.intent;
  const target=groups.get(intent)??{intent,label:group.label,examples:[]};
  if(!target.examples.some(e=>plainKey(e)===plainKey(text)))target.examples.push(text);
  groups.set(intent,target);
 }
}
export const SEMANTIC_CATALOG:IntentExamples[]=[...groups.values()];
export const SEMANTIC_EXAMPLES = SEMANTIC_CATALOG.flatMap(group => group.examples.map(text => ({ text, intent: group.intent })));
export const CATALOG_VERSION = 5;
