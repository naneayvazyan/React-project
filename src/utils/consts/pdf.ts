import { EFieldType, IFieldType } from 'types/pdf';

export const fieldTypes: IFieldType[] = [
    {
        id: 'signature',
        type: EFieldType.SIGNATURE,
        title: 'signature',
        icon: 'Pen',
        category: 'standard',
    },
    {
        id: 'checkbox',
        type: EFieldType.CHECKBOX,
        title: 'checkbox',
        icon: 'Verified',
        category: 'form',
    },
    {
        id: 'freeText',
        type: EFieldType.FREE_TEXT,
        title: 'freeText',
        icon: 'AddDate',
        category: 'form',
    },
    {
        id: 'date',
        type: EFieldType.DATE,
        title: 'date',
        icon: 'CalendarDate',
        category: 'standard',
    },
];

