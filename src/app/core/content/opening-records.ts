import type { ArchiveFile } from '../models';

/** Public office records. They establish a handover problem, never a patient identity. */
export const OPENING_FILES: readonly ArchiveFile[] = [
    {
        id: 'night-desk-guide',
        path: '/OPERATIONS/AFTER_HOURS_DESK.TXT',
        title: 'After-hours desk guide',
        modified: '2001-09-11 16:20',
        author: 'Operations / desk copy',
        provenance: 'Annex operating instructions / retained public support copy',
        evidence: [],
        references: ['annex-transfer', 'maintenance'],
        body: `PROVIDENCE OPERATIONS ANNEX / AFTER-HOURS DESK

The night desk receives equipment notices after daytime support leaves.
The operator checks the history, records a reply and passes unresolved
equipment questions to the responsible team.
Extension 214 is the desk's destination, not the equipment's location.

Return keys and telephone separately from outstanding notices. A desk
can be cleared while an equipment obligation remains open. An archive
receipt records delivery of records, not acceptance of that duty.

Refer retained support inquiries through Records Access with the original
filing and later observation. The reviewer determines further disclosure.

Leave a legible list. The carbon underneath the telephone pad is not
a second copy if nobody can read it.`,
    },
    {
        id: 'lin-handover',
        path: '/OPERATIONS/LIN_HANDOVER_QUERY.TXT',
        title: 'Evelyn Lin — unfinished handover',
        modified: '2001-09-19 08:25',
        author: 'Evelyn Lin / outgoing Operations copy',
        provenance: 'Archived handover correspondence / retained support copy',
        evidence: [],
        references: ['maintenance', 'authorization', 'night-desk-guide', 'call'],
        body: `To: Operations / retained service inquiries
From: Evelyn Lin
19 September 2001 / Subject: The list on the empty desk

Keys returned. Tell Facilities the spare handset is in the lower
drawer, not the stationery box.

Billing and the building sensors have stop confirmations. I cannot
find an equivalent completed stop for Service 006, the continuity
monitor. The desk phone has gone. Another notice printed at 02:13.

I am asking who accepted the outstanding work, not asking this office
to switch off equipment. Our old desk cannot answer. Neither can my
name on a rota. I am no longer on call.

Keep the closure filing beside the service observation. A later
reviewer will need both dates. I kept my shift copy. Please keep yours.
Evelyn`,
    },
];
