import { IColumn, IGroupRow } from 'types/tableTypes';
import DotsDropdown, { IDropdownItem } from 'components/molecules/DotsDropdown';
import { IClientTableData } from 'types/clients';

export type ClientRowType = {
    id: string;
    name?: string;
    email?: string;
    whatsApp?: string;
    actions?: string;
};
const MENU_ITEMS: IDropdownItem[] = [
    {
        label: 'Edit',
        icon: 'Edit',
        onClick: () => {},
    },
    {
        label: 'Delete',
        icon: "RecycleBin",
        onClick: () => {},
    },
];
export const CLIENT_TABLE_COLUMN: IColumn<ClientRowType>[] = [
    { key: 'id', title: 'ID', isShow: false },
    { key: 'name', title: 'Name', className: 'md:!w-[27.6%] !w-[150px]' },

    {
        key: 'email',
        title: 'Email',
        className: 'md:!w-[27.4%] !w-[150px]'
    },
    {
        key: 'whatsApp',
        title: 'WhatsApp',
        className: 'md:!w-[27.6%] !w-[150px]'
    },
    {
        key: 'actions',
        title: 'Actions',
        render: (value) => <DotsDropdown items={MENU_ITEMS} className='!w-[144px]' value={value} />,
        className: '!w-[150px] !text-center max-md:!w-[100px]',
    },
];
export const CLIENT_TABLE_DATA: (IClientTableData | IGroupRow<IClientTableData>)[] = [
    {
        id: '12365462',
        name: 'John Doe',
        email: 'email@gmail.com',
        whatsApp: '+37498765432',
        actions: '',
    },
    {
        id: '124233',
        name: 'John Doe',
        email: 'email@gmail.com',
        whatsApp: '+37498765432',
        actions: '',
    },
    {
        id: '3425123',
        name: 'John Doe',
        email: 'email@gmail.com',
        whatsApp: '+37498765432',
        actions: '',
    },
    {
        id: '12433425123',
        name: 'John Doe',
        email: 'email@gmail.com',
        whatsApp: '+37498765432',
        actions: '',
    },
    {
        id: '3425123sws',
        name: 'John Doe',
        email: 'email@gmail.com',
        whatsApp: '+37498765432',
        actions: '',
    },
    {
        id: '34251253453',
        name: 'John Doe',
        email: 'email@gmail.com',
        whatsApp: '+37498765432',
        actions: '',
    },
    {
        id: '34251253453',
        name: 'John Doe',
        email: 'email@gmail.com',
        whatsApp: '+37498765432',
        actions: '',
    },
    {
        id: '34251253453',
        name: 'John Doe',
        email: 'email@gmail.com',
        whatsApp: '+37498765432',
        actions: '',
    },
    {
        id: '34251253453',
        name: 'John Doe',
        email: 'email@gmail.com',
        whatsApp: '+37498765432',
        actions: '',
    },
    {
        id: '12365462',
        name: 'John Doe',
        email: 'email@gmail.com',
        whatsApp: '+37498765432',
        actions: '',
    },
    {
        id: '124233',
        name: 'John Doe',
        email: 'email@gmail.com',
        whatsApp: '+37498765432',
        actions: '',
    },
];

