export type ValuePiece = Date | null;
export type Value = ValuePiece | [ValuePiece, ValuePiece];

export interface ICalendarProps {
    onChange: (value: Value, event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
    showDoubleView?: boolean;
    className?: string
    disabled?: boolean;
    placeholder?:string
    range?: boolean;
    value: Value;
    minDate?:Date;
}


