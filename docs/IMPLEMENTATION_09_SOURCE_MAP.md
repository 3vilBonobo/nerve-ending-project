# Implementation 09 — source and route mapping

All seven author files were read; originals below are unchanged. Scenario v1.0 sources remain controlling. No held-out or journey utterance was added as a recognition reference.

66 families / 396 recognition examples resolve to 61 canonical meanings, including 20 new distinct meanings. 31 normalized examples overlap the captured 08 references; each has one canonical target. The supplied 17-collision list is a subset measured against its earlier v1.1 inventory. Catalogue v5 has 3687 unique references.

| Author family | Canonical route | Minimum gate | Existing sources | Permitted offer | Integration / source review |
|---|---|---|---|---|---|
| ne12_start_where | q_neconv_r02_capabilities | public | readme<br>corporate-profile | show_public_overview | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_what_is_it | q_neconv_company_identity | public | corporate-profile | show_company_profile | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_company_alive | q_neconv_company_active | public | corporate-profile<br>STATUS | show_company_profile | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_who_founded | q_neconv_founders | public | corporate-profile | show_founder_profiles | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_where_meridian | q_neconv_headquarters | public | corporate-profile | search_public_facilities | Source correction: engineering/calibration facilities; no research-site claim. |
| ne12_massachusetts_facilities | q_neconv_facilities | public | corporate-profile | search_public_facilities | Source correction: engineering/calibration; no complete directory or new site. |
| ne12_annex_place | q_neconv_annex | public | annex-transfer<br>authorization | show_annex_records | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_annex_closed_why | q_neconv_company_decline | public | annex-transfer<br>maintenance | show_annex_records | Public consolidation context only; no private motive. |
| ne12_departments_where | q_plain_department_location | public | INFO 006<br>work-directory | search_public_staff | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_who_signed | q_plain_record_author | public | authorization<br>work-directory | show_kell_and_record | Filing J. Kell and directory Julian Kell are presented as separate records; no proven identity/knowledge inference. |
| ne12_who_el_in | q_plain_record_author | public | maintenance<br>work-directory | show_lin_and_record | E. Lin / Evelyn Lin uses approved 05/06 identity mapping; no evidence of later message receipt. |
| ne12_staff_more | q_plain_staff_details | public | work-directory | show_staff_by_department | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_who_is_anna | q_neconv_anna_work | public | work-directory | open_anna_public_profile | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_anna_where_early | q_neconv_anna_status_early | public | work-directory | open_anna_public_profile | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_people_vs_place | q_plain_staff_location | public | work-directory | open_last_profile | Work role does not establish building or private relationship. |
| ne12_products_plain | q_neconv_products | public | corporate-profile | show_product_families | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_monitor_c14 | q_neconv_c_series | public | equipment-qa | open_equipment_qa | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_monitor_location | q_plain_device_location | public | equipment-qa | open_equipment_qa | No ward, patient or installation address invented. |
| ne12_equipment_list | q_plain_equipment_inventory | public | INFO 002 | show_equipment_registry | No per-device inventory invented. |
| ne12_who_owns_product | q_plain_equipment_responsibility | public | work-directory<br>INFO 002 | show_engineering_staff | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_what_is_006 | q_neconv_service_status | public | INFO 006 | show_service_006_record | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_006_why_running | q_neconv_closure_vs_running | public | authorization<br>INFO 006 | compare_public_closure_and_006 | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_which_stopped | q_plain_shutdown_comparison | public | STATUS<br>authorization<br>LOG 004<br>LOG 005<br>LOG 006 | compare_public_closure_and_006 | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_006_who_uses | q_plain_service_operator | public | INFO 006<br>LOG 006 | show_service_006_log | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_006_location | q_plain_service_location | public | INFO 006 | search_public_equipment | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_006_owner | q_plain_service_owner | public | INFO 006<br>LOG 006 | show_notification_route | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_006_call | q_plain_alert_origin | public | LOG 006<br>call<br>INFO 003 | compare_public_notifications | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_003_vs_006 | q_plain_service_delivery | public | INFO 003<br>INFO 006<br>LOG 006<br>call | compare_public_notifications | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_ext214 | q_neconv_night_desk | public | maintenance<br>call | show_night_desk_sources | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_did_anyone_answer | q_plain_delivery_acknowledgement | public | call<br>maintenance | compare_public_notifications | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_what_happened_2001 | q_plain_closure_history | public | authorization<br>annex-transfer<br>maintenance | show_2001_public_sources | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_hidden_records | q_neconv_read_only | public | readme | search_permitted_index | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_odd_pointer | q_neconv_missing_info | public | INFO 008 | inspect_permitted_index_pointer | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_what_is_wrong | q_plain_source_comparison | public | authorization<br>INFO 006 | compare_public_closure_and_006 | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_someone_lying | q_neconv_trust | public | authorization<br>INFO 006 | show_relevant_sources | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_compare_simple | q_plain_source_comparison | public | authorization<br>INFO 006 | compare_recent_permitted_sources | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_which_record_matters | q_plain_record_context | public |  | explain_last_record | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_what_have_i_found | q_case_evidence | public | bounded previous permitted source<br>bounded previous permitted source | open_journal_summary | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_give_hint | q_fresh_investigation_hint | public | bounded previous permitted source<br>bounded previous permitted source | contextual_progressive_hint | Existing observation prerequisites; never a solution from merely opening two documents. |
| ne12_this_is_boring | q_neconv_bored | public | bounded previous permitted source<br>bounded previous permitted source | offer_contextual_alternative | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_repetition_complaint | q_neconv_repeat_banter | public | bounded previous permitted source | repair_last_misunderstanding | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_talk_plain | q_neconv_clarify | public | bounded previous permitted source | paraphrase_last_answer_plain | Explicit plain explanation; no persistent depth UI in this scope. |
| ne12_which_one | q_neconv_clarify | public | bounded previous permitted source | resolve_followup_reference | Bounded person/service clarification; no guessed building assignment. |
| ne12_joke_reaction | q_fresh_investigation_reaction | public |  | none | Acknowledgement only; never answers a pending final choice. |
| ne12_are_you_hiding | q_neconv_read_only | public | bounded previous permitted source | source_or_access_explanation | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_mother_identity | q_neconv_system_identity | public | readme | show_r02_help | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_funny_smart | q_neconv_are_you_smart | public |  | none | Reuses 06 dispatcher, tone, humor cooldown and gravity rules. |
| ne12_after_contradiction | q_neconv_closure_vs_running | after_discrepancy | authorization<br>INFO 006<br>call | show_notification_route | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_after_notifications | q_plain_report_preview | after_discrepancy | call<br>annex-transfer | preview_readonly_integrity_report | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_what_is_report | q_plain_report_explanation | after_discrepancy | authorization<br>INFO 006<br>call | preview_readonly_integrity_report | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_report_send | q_case_report | after_discrepancy | bounded previous permitted source | preview_readonly_integrity_report | New ordinary requests create preview; SEND REPORT separately submits. Exact 08 REPORT DISCREPANCY compatibility remains explicit guarded submission. |
| ne12_who_will_answer | q_case_receipt | after_discrepancy | bounded previous permitted source | show_report_status | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_doctor_plain | q_neconv_marsh | after_clinical_review | NE-106 | open_ne106 | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_anna_briefly | q_neconv_failure_mechanism | after_clinical_review | NE-103<br>NE-104 | show_1996_pair | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_anna_consent_plain | q_neconv_consent | after_clinical_review | NE-101<br>NE-104 | show_consent_limits | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_why_cant_unplug | q_neconv_ongoing_life_support | after_clinical_review | NE-104<br>NE-105 | show_taper_review | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_what_is_adaptive | q_plain_adaptive_explanation | after_clinical_review | NE-103<br>NE-107 | explain_last_technical_source | NE-107 stays behind dependency review; only already permitted NE-103 may be linked earlier. |
| ne12_is_this_hurting | q_neconv_distress_vs_survival | after_welfare_comparison | NE-111 | open_welfare_review | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_other_patients_plain | q_neconv_other_patients | after_external_review | NE-107<br>NE-108<br>NE-109<br>NE-110 | show_external_dependency | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_backup_plain | q_neconv_fallbacks | after_external_review | NE-107 | open_ne107 | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_signal_plain | q_neconv_translation_challenge | after_intent_review | NE-112 | open_ne112 | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_final_plain | q_neconv_final_choice | after_final_review | NE-113<br>NE-114 | show_final_risk_packet | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_source_explain | q_neconv_source | public | bounded previous permitted source | show_last_answer_sources | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_date_explain | q_neconv_log_vs_live | public | bounded previous permitted source<br>STATUS | show_source_dates | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_how_to_search | q_neconv_search | public | readme<br>work-directory | open_public_directory | Authored plain/more anchors; original sources and existing authority reducer retained. |
| ne12_unknown_code | q_fresh_investigation_identifier | public | bounded previous permitted source | search_identifier_in_permitted_sources | Known 0417/BRIDGE identifiers reuse 08 recovery-aware handler; generic placeholders get a limitation. |

## Text fidelity and editorial exceptions

The generated author-pack module retains all 66 original plain anchors, deeper anchors, 396 recognition examples, gates and source pointers. Public work profiles and original technical records are never rewritten. The runtime uses sourced Massachusetts wording instead of promoting “research facilities” to established site canon. It treats J. Kell / Julian Kell cautiously. Editorial instructions in give_hint, talk_plain, which_one, joke_reaction and report_send deeper fields are executed as policy rather than printed as dialogue. Context-dependent lines use actual encountered sources; 06 humor remains in its established dispatcher. New summaries and uncertainty statements derive only from these records.

## Remaining author review / content gaps

No complete equipment inventory, serial-to-site directory, installation ward, current employee location, private friendship, proof of complicity, definitive identifier identity, phone-ringing receipt, or complete building directory exists in permitted public sources. Worcester proposals are not promoted to operational facilities. NE-107 remains inaccessible until its actual scope is released. A report receipt is not a clinical summary. Private experience and neural intent remain uncertain; summaries cannot grant treatment authority.

## Original file SHA-256

- CODEX_IMPLEMENTATION_09_PLAIN_LANGUAGE_AND_HUMAN_DISCOVERY.md: `99e8ee242c57b4cbc2047a9f8734ac10c9e0a3afae4a2f71c47307149bfcba39`
- NERVE_ENDING_HUMAN_REASONING_JOURNEYS_v1_2.json: `b8a52f1a1a4b1fa066fdbebbd89e6109296f78a748808607b2c840e74f33057f`
- NERVE_ENDING_PLAIN_LANGUAGE_AND_DISCOVERY_GUIDE_v1_2.md: `61e8bed2d8bd7442d6229d686be3f59f9edb16006e44b94a4522b78d973cd3a2`
- NERVE_ENDING_PLAIN_LANGUAGE_AUTHOR_PACK_v1_2.json: `0a320fe3471075abfb40accb466b5f21d0a95c42c34ac8325a45ab26632edd43`
- NERVE_ENDING_PLAIN_LANGUAGE_HELDOUT_v1_2.json: `585d2c91ddf8825b353e3ff114eec99940ec21957edbfaeb2fdc5c4dd08b31bc`
- NERVE_ENDING_V12_IMPORT_COLLISIONS.json: `2a67760959f5c692988273cc6baf6b94f06465d5d62194a5174a13a2bbe4c955`
- README_IMPLEMENTATION_09_HANDOFF.md: `4ef70ffcb0e74ea0e714c174f4cc274d345cd2e66c35d05ca4abb397f62fb25d`
