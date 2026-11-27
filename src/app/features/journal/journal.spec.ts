import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { Journal } from './journal';
import { Session } from '../../core/state/session';
import { newGame, runInput } from '../../core/engine/game';
describe('journal source navigation', () => {
    beforeEach(async () => {
        Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { configurable: true, value: function (this: HTMLDialogElement) { this.open = true; } });
        const state = ['OPEN authorization', 'INFO 006', 'OPEN call'].reduce((s, i) => runInput(s, i).state, newGame());
        await TestBed.configureTestingModule({ imports: [Journal], providers: [{ provide: Session, useValue: { state: signal(state), submit: vi.fn() } }] }).compileComponents();
    });
    afterEach(() => { Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal'); });
    it('renders actual observed citations, a quiet unresolved question and no protected content', () => {
        const fixture = TestBed.createComponent(Journal);
        fixture.detectChanges();
        const e = fixture.nativeElement as HTMLElement;
        expect(e.querySelector('dialog')?.open).toBe(true);
        for(const title of ['What you found','What doesn’t fit','Questions still open','People and places','Sources and technical details'])expect(e.textContent).toContain(title);
        expect(Array.from(e.querySelectorAll('details')).find(d=>d.querySelector('summary')?.textContent?.startsWith('Sources and technical details'))?.open).toBe(false);
        expect(e.textContent).toContain('/ADMIN/CLOSURE_LIST.TXT');
        expect(e.textContent).not.toMatch(/NE-104|Helen Marsh|PATIENT: ANNA/);
        const opened: string[] = [];
        fixture.componentInstance.opened.subscribe(id => opened.push(id));
        const button = Array.from(e.querySelectorAll<HTMLButtonElement>('button')).find(b => b.textContent === 'Open Closure list')!;
        button.click();
        expect(opened).toEqual(['authorization']);
        expect(TestBed.inject(Session).state().scenario!.events).toEqual([]);
        fixture.destroy();
    });
    it('allows explicit public comparisons while rejecting referrals and final operations', () => {
        const fixture = TestBed.createComponent(Journal);
        fixture.detectChanges();
        const journal = fixture.componentInstance, session = TestBed.inject(Session);
        journal.inspect('CONFIRM OPERATION');
        journal.inspect('REPORT DISCREPANCY');
        expect(session.submit).not.toHaveBeenCalled();
        journal.inspect('INFO 006');
        expect(session.submit).toHaveBeenCalledWith('INFO 006');
        const button = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('button')).find(b => b.textContent?.includes('Compare closure and Service 006'))!;
        button.click();
        expect(session.submit).toHaveBeenCalledWith('Compare the closure records with Service 006.');
        fixture.destroy();
    });
});
