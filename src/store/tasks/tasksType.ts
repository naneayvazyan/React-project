import { IconName } from '@/assets/icons';
import { IClientTableData } from '@/types/clients';

export interface IGetTasksResData<T> {
    tasks: T[]
    pagination: IPagination
}

export type TTrackStatus = 'sent' | 'viewed' | 'signed' | 'scheduled';

export interface IClientItem {
    id: string
    name: string
    email: string
    whatsApp: null | string
}

export interface ITaskItem {
    id: string
    fileName: string
    createdAt: null | string
}

export interface IActivityItem {
    status: string
    icon: IconName
    doneAt: null | string
    step: number
}

export interface IFormattedActivityItem extends Omit<IActivityItem, 'doneAt' | 'status'> {
    label: string,
    isDone: boolean,
    time: string
}

export interface ITrackFormattedItem {
    id: string
    name: string
    client: string
    action: string
    taskId: string
    status: string
    clientId: string
    activity: IFormattedActivityItem[]
    createdDate: undefined | string,
}

export interface ISendReminder {
    taskId: string;
}

export interface ISendReminderResData extends ISendReminder {
    success: boolean
}


export interface IBulkCreateTask {
    clients: IClientTableData[]
    templateId: string
    jobId: string
}

export interface IFieldData {
    fieldId: string;
    value: string;
}

export interface IFillFieldsRequest {
    taskId: string;
    clientId: string;
    fields: IFieldData[];
}

export interface IFillFieldsResponseData {
    updated: number;
    notFound: string[];
    total: number;
}

export interface IDownloadFilledPdfRequest {
    taskId: string;
}

export interface ITask {
    id: string
    fileName: string
    createdAt: string
    tracks: ITrack[]
}

export interface ITrack {
    id: string
    status: TTrackStatus
    client: IClientItem
    activity : IActivityItem[]
}

export interface IFormattedTask {
    id: string
    render: any
    name: string
    isGroup: boolean
    initiallyExpanded: boolean
    children: ITrackFormattedItem[]
}

export interface IField {
    id: string;
    label: string;
    type: string;
    height: number;
    width: number;
    x: number;
    y: number;
    receiverId: string;
    templateId: string | null;
    value: string;
    taskId: string;
    sendType: string;
    createdAt: string;
    page: number;
    receiver: {
        id: string;
        name: string;
        email: string;
        whatsApp: string;
        isSaved: boolean;
        userId: string;
        createdAt: string;
    };
}

export interface ITrack {
    id: string;
    status: TTrackStatus;
    fromId: string;
    toId: string;
    taskId: string;
    createdAt: string;
    to: {
        id: string;
        name: string;
        email: string;
        whatsApp: string;
        isSaved: boolean;
        userId: string;
        createdAt: string;
    };
    statusTimes: Array<{
        id: string;
        trackId: string;
        status: string;
        time: string;
        createdAt: string;
    }>;
}

export interface ITaskByIdData {
    id: string;
    sentTime: string | null;
    fileId: string;
    createdAt: string;
    file: {
        id: string;
        path: string;
        name: string;
        folderId: string | null;
        createdAt: string;
    };
    fields: IField[];
    tracks: ITrack[];
}
