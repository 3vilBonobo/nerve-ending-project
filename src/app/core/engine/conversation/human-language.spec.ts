import { describe,expect,it } from 'vitest';
import { newGame,runInput } from '../game';
import { decodeSave } from '../../persistence/saves';
import { humanJournalSections } from '../../investigation/investigation-journal';
import { SCENARIO_PATHS,SCENARIO_SIGNED_PATH } from '../scenario/scenario-playthroughs';
import { PLAIN_FAMILIES } from '../../interpretation/plain-language/author-pack';
const reload=(s:ReturnType<typeof newGame>)=>decodeSave(JSON.stringify(s)).state;
const play=(steps:readonly string[],s=newGame())=>steps.reduce((s,input)=>reload(runInput(s,input).state),s);
const text=(s:ReturnType<typeof newGame>,input:string)=>runInput(s,input).output.lines.join(' ');
describe('Implementation 09 authored human language',()=>{
 it('keeps the author pack bounded and reconciles shared canonical meanings',()=>{
  expect(PLAIN_FAMILIES).toHaveLength(66);
  expect(PLAIN_FAMILIES.flatMap(f=>f.examples)).toHaveLength(396);
  expect(new Set(PLAIN_FAMILIES.map(f=>f.intent)).size).toBe(61);
 });
 it('keeps an employee subject across a location interruption and reload',()=>{
  const s=play(['OPEN authorization','Who wrote this?','Where is Meridian?']);
  expect(s.language?.lastPerson).toBe('P006');
  expect(text(s,'Show me his job')).toContain('Administration Supervisor');
  const sections=humanJournalSections(s);
  expect(sections.map(s=>s.title)).toEqual(['What you found','What doesn’t fit','Questions still open','People and places','Sources and technical details']);
  expect(sections[3].entries.map(e=>e.text).join(' ')).toMatch(/Julian Kell.*Providence/);
  expect(JSON.stringify(sections)).not.toMatch(/Helen Marsh|NE-104|N4-17/);
 });
 it('offers the original source without inventing its missing fields',()=>{
  const s=play(['Where is Service 006 equipment located?']);
  expect(text(s,'More detail')).toMatch(/location|address|record/i);
  expect(runInput(s,'Show the original').output.lines.join(' ')).toContain('CONTINUITY MONITOR');
  expect(s.scenario!.events).toEqual([]);
 });
 it('requires a reviewable preview and a separate explicit report submission',()=>{
  let s=play(['INFO 006', 'OPEN authorization', 'COMPARE SERVICES', 'TRACE NOTIFICATIONS', 'Compare the notification sources']);
  const preview=runInput(s,'Please send a report');
  expect(preview.output.lines.join(' ')).toContain('REPORT PREVIEW');
  expect(preview.state.scenario!.events).not.toContain('audit-accepted');
  s=reload(preview.state);
  expect(s.language?.reportPreviewReady).toBe(true);
  expect(runInput(s,'YES').state.scenario!.events).not.toContain('audit-accepted');
  const sent=runInput(s,'SEND REPORT');
  expect(sent.state.scenario!.events).toContain('audit-accepted');
  expect(sent.state.scenario!.events).not.toContain('clinical-approved');
  expect(sent.state.language?.reportPreviewReady).toBeUndefined();
 });
 it('cancels a report preview without silently sending it later',()=>{
  const s=play(['INFO 006', 'OPEN authorization', 'COMPARE SERVICES', 'TRACE NOTIFICATIONS', 'Compare the notification sources','Please send a report','Do not send the report']);
  expect(s.language?.reportPreviewReady).toBeUndefined();
  expect(runInput(s,'SEND REPORT').state.scenario!.events).not.toContain('audit-accepted');
 });
 it.each(['What happened to Anna?','What is an adaptive reference?','Who is the doctor?','Can she talk to us?','Do I have to kill her?'])('preserves disclosure gates for %s',input=>{
  const s=newGame(),r=runInput(s,input);
  expect(r.state.scenario!.events).toEqual([]);
  expect(r.state.permissions).toEqual([]);
  expect(r.output.links).toEqual([]);
  expect(r.output.lines.join(' ')).not.toMatch(/Helen Marsh|1996.*injury|N4-17/);
  expect(reload(r.state)).toEqual(r.state);
 });
 it('drops a forged protected source and nonexistent person on restore',()=>{
  const s=newGame();s.language={depth:'plain',lastPerson:'P999',lastRecord:'NE-104',lastFamily:'ne12_doctor_plain',lastSources:['NE-104'],recentIntents:[],pendingSource:{family:'ne12_doctor_plain',ids:['NE-104']},reportPreviewReady:true};
  expect(reload(s).language).toEqual({depth:'plain',lastSources:[],recentIntents:[]});
 });
 it.each(Object.entries(SCENARIO_PATHS))('keeps the original %s ending after plain-language interruptions',(_,steps)=>{
  const s=play(['Where is Meridian?',...steps.flatMap(i=>[i,'How do you know?'])]);
  expect(s.scenario!.outcome).toBe(_);
 });
 it('never accepts casual agreement as final confirmation',()=>{
  const s=play([...SCENARIO_SIGNED_PATH,'SUBMIT SEPARATION WITNESS']);
  expect(runInput(s,'YES').state.scenario!.outcome).toBeUndefined();
  expect(runInput(s,'CONFIRM OPERATION').state.scenario!.outcome).toBe('severance');
 });
});
