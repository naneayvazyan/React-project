import { EConfigType, EFieldType } from 'types/pdf';

interface IBoxPosition {
    x: number;
    y: number;
}

interface IBoxSize {
    width: number;
    height: number;
}

export interface IBoxState {
    id?: string
    title?: string;
    type: EFieldType;
    size: IBoxSize;
    position: IBoxPosition;
    client?: string;
    value?:string
    sendType?: EConfigType
}
export interface IPlacedField {
    id: string;
    type: EFieldType;
    title: string;
    x: number; 
    y: number; 
    width: number; 
    height: number; 
    page: number;
    value?: string;
    client?: string;
    isSigned?: boolean;
    sendType?:EConfigType
}

export interface IInitialState {
    boxState: IPlacedField[];
    selectedFile: File | null;
    openedConfigurationIndex: number | null;
    taskId: string | null;
    clientId: string | null;
    isLoading: boolean;
}

export interface IFieldBEData {
    id: string;
    label: string;
    type: EFieldType;
    height: number;
    width: number;
    x: number;
    y: number;
    receiverId: string;
    templateId: string;
    value: string | null;
    page:number
}

interface ISender {
    name: string;
    email: string;
}

export interface IApprovalData {
    selectedFile: File;
    boxState: IPlacedField[];
    sender: ISender;
}
