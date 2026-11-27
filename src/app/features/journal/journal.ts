import { AfterViewInit, Component, ElementRef, computed, inject, output, viewChild } from '@angular/core';
import { Session } from '../../core/state/session';
import { fileById } from '../../core/content/record-registry';
import { investigationHint, humanJournalSections } from '../../core/investigation/investigation-journal';
@Component({ selector: 'ne-journal', standalone: true, templateUrl: './journal.html', styleUrl: './journal.css' })
export class Journal implements AfterViewInit {
    readonly session = inject(Session);
    readonly closed = output<void>();
    readonly opened = output<string>();
    readonly panel = viewChild.required<ElementRef<HTMLDialogElement>>('panel');
    readonly sections = computed(() => humanJournalSections(this.session.state()));
    // A passive view describes possibilities. Invitations are issued by submitted
    // conversation/help requests, which persist the corresponding bounded offer.
    readonly hint = computed(() => investigationHint(this.session.state(), 2));
    sourceTitle(id:string):string { return fileById(id)?.title??id; }
    sourceCommand(id:string):string { return 'OPEN '+(fileById(id)?.path??id); }
    ngAfterViewInit(): void {
        this.panel().nativeElement.showModal();
    }
    inspect(command: string): void {
        // Explicit public comparisons use the same reducer and prerequisites as typed input.
        // Referrals, protected reviews and final choices are not journal shortcuts.
        if (/^(?:STATUS|(?:INFO|LOG) 00[1-8]|COMPARE SERVICES|TRACE NOTIFICATIONS)$/.test(command)) {
            const request=command==='COMPARE SERVICES'?'Compare the closure records with Service 006.':command==='TRACE NOTIFICATIONS'?'Compare 003 and 006.':command;
            void this.session.submit(request);
            this.closed.emit();
        }
    }
    help(): void {
        void this.session.submit('MORE HELP');
        this.closed.emit();
    }
}
