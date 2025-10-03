import { IColumn, IGroupRow } from 'types/tableTypes';
import DotsDropdown, { IDropdownItem } from 'components/molecules/DotsDropdown';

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
    { key: 'name', title: 'Name',className:'w-[16.6%]' },
    
    {
        key: 'email',
        title: 'Email',
        className:'w-[16.4%]'
    },
    {
        key: 'whatsApp',
        title: 'Whats App',
        className:'w-[16.6%]'
    },
    {
        key: 'actions',
        title: 'Actions',
        render: (value) => <DotsDropdown items={MENU_ITEMS} className='!w-[144px]' value={value} />,
        className: '!w-[150px] !text-center max-md:!w-[100px]',
    },
];
export const CLIENT_TABLE_DATA: (ClientRowType | IGroupRow<ClientRowType>)[] = [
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

