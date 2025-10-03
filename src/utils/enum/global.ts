export enum PARAMS {
    STATUS = 'status',
    SEARCH = 'search',
    LIMIT = 'limit',
    PAGE = 'page',
    DATE = 'date',
}

export enum STATUS {
    SUCCESS = 'success',
    FAILED = 'failed',
}

export enum TASK_STATUS {
    sent = 'SENT',
    scheduled = 'SCHEDULED',
    viewed = 'VIEWED',
    signed = 'SIGNED',
    canceled = 'CANCELED',
}

export enum TASK_TYPE {
    sent = 'SENT',
    scheduled = 'SCHEDULED',
    viewed = 'VIEWED',
    signed = 'SIGNED',
    canceled = 'CANCELED',
}

export enum ROLE {
    ADMIN = 'admin',
    USER = 'user',
}