import { IconName } from "assets/icons";

interface ISideBarOption {
    label: string;
    path: string;
}

export interface ISideBarItem {
    label: string;
    icon: IconName;
    isSelect: boolean;
    path?: string;
    options?: ISideBarOption[];
}
