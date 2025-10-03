import { EConfigType, EFieldType } from '@/types/pdf';
import { IBoxState } from '../pdf/pdfTypes';

export interface ITemplete {
    templateName: string;
    fields: IBoxState[];
    sentTime?: Date;
    file: File;
}

export interface ITemplateData {
    id: string;
    name: string;
    fields: IBoxState[];
    file?: File;
    createdAt?: string;
    updatedAt?: string;
}

export interface IDocScroll {
    x: number;
    y: number;
}

export interface ISearchedFolder {
    id: string;
    name: string;
    parentId: string | null;
    createdAt: string; 
    updatedAt: string; 
}

export interface IMyTasks {
    tracks: ITemplateTrack[];
    pagination: ITemplateTracksPagination;
}

export interface IInitialState {
    createdTemplate: ITemplete;
    docScroll: IDocScroll;
    searchedFolders: ISearchedFolder[];
    isLoading: boolean;
    isSuccess: boolean;
    errorMassage: string;
    myTasks: IMyTasks;
}

export interface ISendTaskFields {
    label: string;
    type: EFieldType;
    x: number;
    y: number;
    width: number;
    height: number;
    receiverId: string;
    sendType: EConfigType
    page: number;
}

export interface ISendTask {
    templateName: string;
    fields: ISendTaskFields[];
    sentTime?: string;
    file: File;
}

export interface ISendTemplateFields extends Omit<ISendTaskFields, 'receiverId' | 'sendType' > {}

export interface ITemplateTrackClient {
    id: string;
    name: string;
    email: string;
    whatsApp: string;
}

export interface ITemplateTrackTask {
    id: string;
    fileName: string;
}

export interface ITemplateTrackActivity {
    status: string;
    doneAt: string | null;
}

export interface ITemplateTrack {
    id: string;
    status: string;
    client: ITemplateTrackClient;
    task: ITemplateTrackTask | null;
    activity: ITemplateTrackActivity[];
}

export interface ITemplateTracksPagination {
    currentPage: number;
    totalPages: number;
    totalCount: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    limit: number;
}

export interface ITemplate {
    createdAt: string
    fileId: string
    folderId: string
    id: string
    name: string
}

