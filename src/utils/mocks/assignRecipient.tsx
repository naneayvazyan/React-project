import EditButton from 'components/molecules/EditButton';
import { EFieldType } from '@/types/pdf';
import { IColumn } from 'types/tableTypes';
export type AssignRowType = {
    id: string;
    field?: string;
    type?: EFieldType;
    client?: string | number;
    action?: string;
};

export const getAssignRecipientTableColumn = (
    openedConfigurationIndex: number | null,
    openConfiguration: CallableFunction,
) => {
    const ASSIGN_RECIPIENT_TABLE_COLUMN: IColumn<AssignRowType>[] = [
        { key: 'id', title: 'ID', isShow: false },
        {
            key: 'field',
            title: 'Field',
            className: '!py-3',
        },
        {
            key: 'type',
            title: 'Type',
            className: '!py-3',
        },
        {
            key: 'client',
            title: 'Client',
            className: '!py-3',
        },
        {
            key: 'action',
            title: 'Action',
            render: (_, __, index) => (
                <EditButton
                    isActive={openedConfigurationIndex === index}
                    onClick={() =>
                        openConfiguration(openedConfigurationIndex === index ? null : index)
                    }
                />
            ),
            className: 'w-[110px] text-center !py-2',
        },
    ];

    return ASSIGN_RECIPIENT_TABLE_COLUMN;
};
