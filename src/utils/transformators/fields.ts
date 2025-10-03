import {  IFieldBEData, IPlacedField } from 'store/pdf/pdfTypes';
import { EFieldType } from 'types/pdf';

export const transformFieldsToBoxes = (data: IFieldBEData[]): IPlacedField[] => {
    return data.map((item) => ({
        title: item.label || '',
        type: item.type as EFieldType,
        width: item.width,
        height: item.height,
        page: item.page,
        x: item.x,
        y: item.y,
        client: item.receiverId || undefined,
        id: item.id,
    }));
};
