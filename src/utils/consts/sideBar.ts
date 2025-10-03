import { ROUTE_PATHS } from 'routes/consts';
import { ISideBarItem } from 'types/sidebar';



export const SIDEBAR_ITEMS: ISideBarItem[] = [
    {
        label: 'Dashboard',
        icon: 'Dashboard',
        isSelect: false,
        path: ROUTE_PATHS.DASHBOARD,
    },
    {
        label: 'Tasks',
        icon: 'Task',
        isSelect: true,
        options: [
            { label: 'MyTasks', path: ROUTE_PATHS.TASKS_MY },
            { label: 'Folders', path: ROUTE_PATHS.TASKS_FOLDERS },
        ],
    },
    {
        label: 'Clients',
        icon: 'Client',
        isSelect: false,
        path: ROUTE_PATHS.CLIENTS,
    },
    {
        label: 'Templates',
        icon: 'Template',
        isSelect: false,
        path: ROUTE_PATHS.TEMPLATES,
    },
    // {
    //     label: 'Billing',
    //     icon: 'Billing',
    //     isSelect: false,
    //     path: ROUTE_PATHS.BILLING,
    // },
];

export const SIDEBAR_CREATE_ITEMS: Omit<ISideBarItem, 'isSelect' | 'options'>[] = [
    {
        label: 'Task',
        icon: 'Task',
        path: ROUTE_PATHS.TASKS_MY,
    },
    {
        label: 'Bulk Send',
        icon: 'SendFile',
        path: ROUTE_PATHS.BULK_SEND_DOCUMENTS,
    },
    {
        label: 'Template',
        icon: 'Template',
        path: ROUTE_PATHS.TEMPLATES,
    },
    {
        label: 'Client',
        icon: 'Client',
        path: ROUTE_PATHS.CLIENTS,
    },
];
