import { IconName } from "assets/icons";

export interface IActivityStep {
    label: string;
    time: string;
    icon: IconName;
    step: number;
    isDone?: boolean
}
export interface IBottomStep{
    label: string;
    icon: IconName;
    step: number;
}
