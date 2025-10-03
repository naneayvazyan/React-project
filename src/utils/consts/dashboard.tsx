import React from 'react';

import {  ProgressPills, Badge } from 'components';

import { IGetActiveFormattedTasks, IGetRecentFormattedTasks } from 'store/dashboard/dashboadrType';
import { statusToBadgeType } from 'utils/mocks/myTasks';
import { IColumn } from 'types/tableTypes';

export const DOCUMENTS_TABLE_COLUMN: IColumn<IGetActiveFormattedTasks>[] = [
    { key: 'id', title: 'ID', isShow: false },
    { key: 'name', title: 'Name', className: 'md:!w-[26.4%] !w-[150px]' },
    {
        key: 'client',
        title: 'Client',
        className: 'md:!w-[20.4%] !w-[150px]'
    },
    {
        key: 'status',
        title: 'Status',
        render: (value: string) => (
            <Badge
                type={
                Object.prototype.hasOwnProperty.call(statusToBadgeType, value)
                    ? statusToBadgeType[value as keyof typeof statusToBadgeType]
                    : 'SENT'
            }
    />
),
className: 'md:!w-[20.4%] !w-[150px]',
},
{
    key: 'activity',
        title: 'Progress',
    render: (activity) => <ProgressPills activity={activity} />,
    className: 'md:!w-[36%] !w-[250px]'
}
];

export const RECENT_TABLE_COLUMN: IColumn<IGetRecentFormattedTasks>[] = [
    { key: 'id', title: 'ID', isShow: false },
    { key: 'type', title: 'Type', className: 'max-md:!w-[150px]' },

    {
        key: 'status',
        title: 'Status',
        render: (value) => {
            return <Badge
                type={
                Object.prototype.hasOwnProperty.call(statusToBadgeType, value)
                    ? statusToBadgeType[value as keyof typeof statusToBadgeType]
                    : 'SENT'
            }
            />
        },
        className: 'max-md:!w-[150px]',
    },
    {
        key: 'description',
        title: 'Description',
        className: 'md:!w-1/2 !w-[300px]',
    },
];