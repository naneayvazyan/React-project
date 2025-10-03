import { EFieldType } from "types/pdf";
import { IBoxState } from "store/pdf/pdfTypes";


const APPROVE_DATA_RAW: IBoxState[] = [
    {
        title: "Client Signature",
        type: EFieldType.SIGNATURE,
        size: { width: 150, height: 50 },
        position: { x: 100, y: 200 },
        client: "John Doe",
    },
    {
        title: "Agreement Date",
        type: EFieldType.DATE,
        size: { width: 100, height: 30 },
        position: { x: 300, y: 220 },
    },
    {
        title: "Terms Accepted",
        type: EFieldType.CHECKBOX,
        size: { width: 20, height: 20 },
        position: { x: 500, y: 240 },
        client: "Jane Smith",
    },
    {
        title: "Additional Comments",
        type: EFieldType.FREE_TEXT,
        size: { width: 250, height: 100 },
        position: { x: 150, y: 300 },
    },
    {
        title: "Client Signature 2",
        type: EFieldType.SIGNATURE,
        size: { width: 150, height: 50 },
        position: { x: 100, y: 200 },
        client: "John Doe",
    },
];

export type IBoxStateWithId = IBoxState & { id: string };

export const APPROVE_DATA: IBoxStateWithId[] = APPROVE_DATA_RAW.map((item, index) => ({
    ...item,
    id: Math.floor(1000000000 + Math.random() * 9000000000).toString(),
}));
