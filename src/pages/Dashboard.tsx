import React from 'react';

import { useGetSummaryQuery, useGetDashboardTasksQuery } from 'store/dashboard/dashboard';
import { DOCUMENTS_TABLE_COLUMN, RECENT_TABLE_COLUMN } from 'utils/consts/dashboard';
import { useRouteTranslation } from 'hooks';

import {
    Table,
    DashboardCard,
    SigningSummary,
    TableHeaderTitle,
} from 'components';

import { IGetActiveFormattedTasks, IGetRecentFormattedTasks } from 'store/dashboard/dashboadrType';

const Dashboard: React.FC = () => {
    const t = useRouteTranslation();

    const { data, isLoading } = useGetSummaryQuery(null);
    const { data: tasks, isSuccess } = useGetDashboardTasksQuery({
        page: 1,
        limit: 100,
    });
    const NO_DATA_MESSAGE_DOCUMENTS = {
        textOne: t('noDataTitleDocument'),
        textTwo: t('noDataMessageDocument')
    }
    const NO_DATA_MESSAGE_RECENT = {
        textOne: t('noDataTitleRecent'),
        textTwo: t('noDataMessageRecent')
    }

    return (
        <div className='pageContainer !h-full max-xs:!p-[20px]'>
            <div className='flex justify-between items-center py-[10px] mp-1'>
                <h1 className='text-white text-2xl'>{t('dashboard')}</h1>
            </div>
            <div className='flex justify-between gap-4 max-lg:flex-col max-lg:gap-[10px]'>
                <div className='h-[103px]'>
                    <SigningSummary
                        isLoading={isLoading}
                        todayCount={data?.signedToday ?? 0}
                        weekCount={data?.signedThisWeek ?? 0}
                    />
                </div>
                <div className='flex gap-[10px] h-[103px] flex-wrap max-xl:h-max'>
                    <DashboardCard isLoading={isLoading} status='SENT' count={data?.userTasksCount ?? 0} />
                    <DashboardCard isLoading={isLoading} status='VIEWED' count={data?.clientsViewedCount ?? 0} />
                    <DashboardCard isLoading={isLoading} status='SIGNED' count={data?.allSignedCount ?? 0} />
                </div>
            </div>
            <div>
                <Table<IGetActiveFormattedTasks>
                    hasHeader
                    isLoading={isLoading}
                    columns={DOCUMENTS_TABLE_COLUMN}
                    noDataMessages={NO_DATA_MESSAGE_DOCUMENTS}
                    tableBodyClassName='!rounded-b-lg max-h-[43vh] min-h-[309px]'
                    data={isSuccess ? tasks.activeDocuments : []}
                    headerTitle={<TableHeaderTitle icon='MessageGear' title={t('ActiveDocuments')} />}
                />
            </div>
            <div>
                <Table<IGetRecentFormattedTasks>
                    hasHeader
                    isLoading={isLoading}
                    columns={RECENT_TABLE_COLUMN}
                    noDataMessages={NO_DATA_MESSAGE_RECENT}
                    data={isSuccess ? tasks.recentActions : []}
                    tableBodyClassName='!rounded-b-lg max-h-[43vh] min-h-[230px]'
                    headerTitle={<TableHeaderTitle icon='Analytics' title={t('RecentActions')} />}
                />
            </div>
        </div>
    );
};

export default Dashboard;
