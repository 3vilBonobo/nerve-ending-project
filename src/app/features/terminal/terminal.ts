import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, computed, effect, inject } from '@angular/core';
import { Session } from '../../core/state/session';
import { TerminalEntry } from '../../core/models';
import { investigationPrompt } from '../../core/engine/opening/investigation';
import { scenarioAftermath } from '../../core/engine/scenario/scenario-endings';
@Component({
    selector: 'ne-terminal', standalone: true, templateUrl: './terminal.html',
})
export class Terminal implements AfterViewInit, OnDestroy {
    readonly session = inject(Session);
    readonly investigationPrompt = computed(() => investigationPrompt(this.session.state()));
    readonly entries = computed<(TerminalEntry & {
        printing?: boolean;
        aftermath?: string[];
    })[]>(() => {
        const reply = this.session.playback.current();
        return this.session.state().terminalHistory.map(entry => reply?.phase === 'printing' && reply.entry === entry
            ? { ...entry, lines: reply.visibleText ? reply.visibleText.split('\n') : [], links: [], printing: true }
            : entry).map(entry => ({...entry,
                aftermath: this.session.state().scenario?.outcome && entry.input.trim().toUpperCase() === 'CONFIRM OPERATION' && entry.lines[0]?.includes('WITNESS RECEIPT:')
                    ? scenarioAftermath(this.session.state().scenario!) : undefined}));
    });
    @ViewChild('scrollback')
    private scrollback?: ElementRef<HTMLElement>;
    @ViewChild('command')
    private command?: ElementRef<HTMLInputElement>;
    @ViewChild('operationPanel')
    private operationPanel?: ElementRef<HTMLElement>;
    input = '';
    caretColumn = 0;
    caretScroll = 0;
    hasSelection = false;
    private position = -1;
    private draft = '';
    private stickToBottom = true;
    private followTimer?: ReturnType<typeof setTimeout>;
    private caretTimer?: ReturnType<typeof setTimeout>;
    private destroyed = false;
    private confirmationTimer?: ReturnType<typeof setTimeout>;
    private lastPending?: string;
    constructor() {
        effect(() => {
            const pending = this.session.state().pendingOperation;
            if (pending !== this.lastPending) {
                this.lastPending = pending;
                clearTimeout(this.confirmationTimer);
                if (pending)
                    this.confirmationTimer = setTimeout(() => this.operationPanel?.nativeElement.focus());
            }
        });
        effect(() => {
            this.entries();
            this.session.playback.current();
            clearTimeout(this.followTimer);
            this.followTimer = setTimeout(() => {
                if (this.stickToBottom && this.scrollback)
                    this.scrollback.nativeElement.scrollTop = this.scrollback.nativeElement.scrollHeight;
                if (this.command)
                    this.updateCaret(this.command.nativeElement);
            });
        });
    }
    ngAfterViewInit(): void { this.command?.nativeElement.focus(); }
    updateCaret(input: HTMLInputElement): void {
        this.caretColumn = input.selectionStart ?? input.value.length;
        this.caretScroll = input.scrollLeft;
        this.hasSelection = input.selectionStart !== input.selectionEnd;
    }
    scroll(): void {
        const node = this.scrollback?.nativeElement;
        if (node)
            this.stickToBottom = node.scrollHeight - node.scrollTop - node.clientHeight < 90;
    }
    async submit(): Promise<void> {
        const input = this.input;
        if (!input.trim() || this.session.busy())
            return;
        this.input = '';
        this.position = -1;
        this.stickToBottom = true;
        await this.session.submit(input);
        if (!this.destroyed)
            this.command?.nativeElement.focus();
    }
    showAll(event?: Event): void {
        if (!this.session.busy())
            return;
        event?.preventDefault();
        this.session.playback.skip();
    }
    history(event: KeyboardEvent): void {
        if (!['ArrowUp', 'ArrowDown'].includes(event.key))
            return;
        event.preventDefault();
        const items = this.session.state().terminalHistory.map(entry => entry.input).filter(Boolean).reverse();
        if (this.position === -1)
            this.draft = this.input;
        this.position = event.key === 'ArrowUp' ? Math.min(this.position + 1, items.length - 1) : Math.max(-1, this.position - 1);
        this.input = this.position === -1 ? this.draft : items[this.position] ?? '';
        clearTimeout(this.caretTimer);
        this.caretTimer = setTimeout(() => { if (this.command)
            this.updateCaret(this.command.nativeElement); });
    }
    ngOnDestroy(): void { this.destroyed = true; clearTimeout(this.followTimer); clearTimeout(this.caretTimer); clearTimeout(this.confirmationTimer); }
}
