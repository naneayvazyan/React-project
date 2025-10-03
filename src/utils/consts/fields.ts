import { EFieldType, IField } from "types/pdf";

export const FIELDS: IField[] = [
    { icon: 'Pen', type: EFieldType.SIGNATURE },
    { icon: 'CalendarDate', type: EFieldType.DATE },
    { icon: 'Verified', type: EFieldType.CHECKBOX },
    { icon: 'AddDate', type: EFieldType.FREE_TEXT },
]