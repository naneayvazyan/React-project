export type TaskRowType = {
    id: string;
    name?: string;
    createdDate?: string;
    client?: string;
    status?: 'SENT' | 'VIEWED' | 'SIGNED' | 'SCHEDULED' | 'CANCELED';
    actions?: string;
}

export const statusToBadgeType = {
    sent: 'SENT',
    viewed: 'VIEWED',
    signed: 'SIGNED',
    scheduled: 'SCHEDULED',
    canceled: 'CANCELED',
} as const;
