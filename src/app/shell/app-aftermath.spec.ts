import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {App} from './app';
import {newGame, runInput} from '../core/engine/game';
import {SCENARIO_PATHS} from '../core/engine/scenario/scenario-playthroughs';
import {SCENARIO_FILES} from '../core/content/scenario-records';
import {decodeSave} from '../core/persistence/saves';

describe('Human-first aftermath with an inspectable unchanged audit',()=> {
  beforeEach(async()=> {
    localStorage.clear();
    vi.stubGlobal('IntersectionObserver',class {observe(){} unobserve(){} disconnect(){}});
    await TestBed.configureTestingModule({imports:[App]}).compileComponents();
  });
  afterEach(()=>vi.unstubAllGlobals());
  it.each(Object.entries(SCENARIO_PATHS))('keeps all %s patients visible while making the complete report optional', (outcome,path)=> {
    const fixture=TestBed.createComponent(App), app=fixture.componentInstance;
    const state=path.reduce((s,input)=>decodeSave(JSON.stringify(runInput(s,input).state)).state,newGame());
    app.session.state.set(state);app.stage.set('desktop');fixture.detectChanges();
    const root=fixture.nativeElement as HTMLElement, card=root.querySelector('.ending-card')!;
    const summary=Array.from(card.querySelectorAll(':scope > p')).map(p=>p.textContent).join(' ');
    for(const name of ['Anna Voss','Mara Hales','Tomas Ibarra','Nadia Bellamy'])expect(summary).toContain(name);
    expect(summary).toContain(outcome==='severance'?'died':'distress');
    const audit=card.querySelector('details')!;
    expect(audit.open).toBe(false);
    expect(audit.querySelector('summary')?.textContent).toContain('full clinical follow-up');
    const record=SCENARIO_FILES.find(f=>f.id===(outcome==='severance'?'NE-115':'NE-116'))!;
    expect(Array.from(audit.querySelectorAll('p')).map(p=>p.textContent).join('\n')).toContain(record.body);
    expect(state.terminalHistory.at(-1)!.lines.join('\n')).toContain(record.body);
    expect(root.querySelector('.terminal-entry:last-child details')).toBeTruthy();
    expect(root.querySelector('.terminal-entry:last-child details')?.hasAttribute('open')).toBe(false);
    expect(summary.length).toBeLessThan(record.body.length);
    app.review();fixture.detectChanges();
    expect(root.querySelector('.ending-card')).toBeNull();
    expect(runInput(state,`OPEN ${record.path}`).openFileId).toBe(record.id);
    fixture.destroy();
  });
});
