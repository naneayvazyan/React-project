import { IconName } from "assets/icons";

export enum EFieldType {
    SIGNATURE = 'signature',
    DATE = 'date',
    CHECKBOX = 'checkbox',
    FREE_TEXT = 'freeText'
}

export enum EConfigType {
    EMAIL = 'email',
    WHATSAPP = 'whatsApp'
} 

export interface IField { icon: IconName, type: EFieldType }


export interface IFieldType {
    id: string;
    type: string;
    title: string;
    icon: any;
    category: 'standard' | 'recipient' | 'form' | 'advanced';
}
export interface IPDFEditorProps {
    step?: number;
    className?: string;
    isEditable?: boolean;
    showLeftSideBar?: boolean;
    showRightSideBar?: boolean;
    onButtonClick?: () => void;
    active?: 'editor' | 'signing';
    showDownload?: boolean;
    isDiagonalLines?: boolean;
    onAutoDetectSignatures?: (
        coordinates: Array<{
            page: number;
            x: number;
            y: number;
            width: number;
            height: number;
            text: string;
        }>,
    ) => void;
}