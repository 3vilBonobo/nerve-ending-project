import { readFile, mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
const path =
  "docs/author-handoffs/implementation09/NERVE_ENDING_PLAIN_LANGUAGE_AUTHOR_PACK_v1_2.json";
const bytes = await readFile(path),
  pack = JSON.parse(bytes);
// Canonical existing 05/06/08 meanings are reused. New labels denote distinct missing subjects.
const map = {
  start_where: "neconv_r02_capabilities",
  what_is_it: "neconv_company_identity",
  company_alive: "neconv_company_active",
  who_founded: "neconv_founders",
  where_meridian: "neconv_headquarters",
  massachusetts_facilities: "neconv_facilities",
  annex_place: "neconv_annex",
  annex_closed_why: "neconv_company_decline",
  departments_where: "plain_department_location",
  who_signed: "plain_record_author",
  who_el_in: "plain_record_author",
  staff_more: "plain_staff_details",
  who_is_anna: "neconv_anna_work",
  anna_where_early: "neconv_anna_status_early",
  people_vs_place: "plain_staff_location",
  products_plain: "neconv_products",
  monitor_c14: "neconv_c_series",
  monitor_location: "plain_device_location",
  equipment_list: "plain_equipment_inventory",
  who_owns_product: "plain_equipment_responsibility",
  what_is_006: "neconv_service_status",
  "006_why_running": "neconv_closure_vs_running",
  which_stopped: "plain_shutdown_comparison",
  "006_who_uses": "plain_service_operator",
  "006_location": "plain_service_location",
  "006_owner": "plain_service_owner",
  "006_call": "plain_alert_origin",
  "003_vs_006": "plain_service_delivery",
  ext214: "neconv_night_desk",
  did_anyone_answer: "plain_delivery_acknowledgement",
  what_happened_2001: "plain_closure_history",
  hidden_records: "neconv_read_only",
  odd_pointer: "neconv_missing_info",
  what_is_wrong: "plain_source_comparison",
  someone_lying: "neconv_trust",
  compare_simple: "plain_source_comparison",
  which_record_matters: "plain_record_context",
  what_have_i_found: "case_evidence",
  give_hint: "fresh_investigation_hint",
  this_is_boring: "neconv_bored",
  repetition_complaint: "neconv_repeat_banter",
  talk_plain: "neconv_clarify",
  which_one: "neconv_clarify",
  joke_reaction: "fresh_investigation_reaction",
  are_you_hiding: "neconv_read_only",
  mother_identity: "neconv_system_identity",
  funny_smart: "neconv_are_you_smart",
  after_contradiction: "neconv_closure_vs_running",
  after_notifications: "plain_report_preview",
  what_is_report: "plain_report_explanation",
  report_send: "case_report",
  who_will_answer: "case_receipt",
  doctor_plain: "neconv_marsh",
  anna_briefly: "neconv_failure_mechanism",
  anna_consent_plain: "neconv_consent",
  why_cant_unplug: "neconv_ongoing_life_support",
  what_is_adaptive: "plain_adaptive_explanation",
  is_this_hurting: "neconv_distress_vs_survival",
  other_patients_plain: "neconv_other_patients",
  backup_plain: "neconv_fallbacks",
  signal_plain: "neconv_translation_challenge",
  final_plain: "neconv_final_choice",
  source_explain: "neconv_source",
  date_explain: "neconv_log_vs_live",
  how_to_search: "neconv_search",
  unknown_code: "fresh_investigation_identifier",
};
const rows = pack.families.map((f) => {
  const key = f.id.replace("ne12_", "");
  if (!map[key]) throw Error("Unmapped family " + f.id);
  return {
    id: f.id,
    intent: "q_" + map[key],
    gate: f.minimum_gate,
    plain: f.authored_plain_response,
    more: f.authored_if_asked_more,
    sources: f.source_requirements,
    offer: f.permitted_next_offer,
    // Context requirements are author-side notes; runtime checks live in the reducers.
    examples: f.player_utterances,
  };
});
await mkdir("src/app/core/interpretation/plain-language", { recursive: true });
// Store repeated field names once, without changing any authored value or loading boundary.
const tuples = rows.map(({id,intent,gate,plain,more,sources,offer,examples}) => [id,intent,gate,plain,more,sources,offer,examples]);
const source = `// Generated only from the 66 author recognition families. No held-out/journey inputs.\n// Author pack SHA-256: ${createHash("sha256").update(bytes).digest("hex")}\nimport type { QueryIntent } from '../../models';\nimport type { Disclosure } from '../conversation/mother-routing';\nexport interface PlainFamily {id:string;intent:QueryIntent;gate:Disclosure;plain:string;more:string;sources:readonly string[];offer:string|null;examples:readonly string[]}\nconst rows:readonly (readonly unknown[])[] = ${JSON.stringify(tuples)};\nexport const PLAIN_FAMILIES = rows.map(([id,intent,gate,plain,more,sources,offer,examples])=>({id,intent,gate,plain,more,sources,offer,examples})) as unknown as readonly PlainFamily[];\nexport const PLAIN_INTENTS = new Set<string>(PLAIN_FAMILIES.map(f=>f.intent));\n`;
await writeFile(
  "src/app/core/interpretation/plain-language/author-pack.ts",
  source,
);
console.log(
  JSON.stringify({
    families: rows.length,
    recognitionExamples: rows.reduce((n, f) => n + f.examples.length, 0),
    distinctCanonicalMeanings: new Set(rows.map((f) => f.intent)).size,
  }),
);
