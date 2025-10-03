import { STATUS } from 'utils/enum';

export interface IClientTableData  {
    id: string;
    name: string;
    email: string;
    whatsApp: string;
    actions: string;
}

export interface IExportClientsCSV {
    clients: IClientTableData[]
    jobId: string
}

export interface ICreateClients {
    jobId: string
    maxClients: number
}

export interface IBatchProgressParsedData {
    current: number;
    total: number;
}

export interface IImportResult {
    name: string;
    email: string;
    whatsApp: string;
    imported: boolean;
}

type ModalData = {
    icon: React.ReactNode
    text: string
};


export type TResultUIDetails = Record<STATUS, ModalData>

export type ModalState = {
    [STATUS.FAILED]: ModalData;
    [STATUS.SUCCESS]: ModalData;
};


