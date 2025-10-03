import { useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import toast from 'react-hot-toast';

import {
    useCancelTaskMutation,
    useGetTasksQuery,
    useSendReminderMutation,
} from 'store/tasks/tasks';
import { ERROR_MESSAGES } from 'utils/consts/messages';
import { PARAMS, TASK_STATUS } from 'utils/enum';
import { useDebounce } from 'hooks/useDebounce';
import { ROUTE_PATHS } from 'routes/consts';
import { useRouteTranslation } from 'hooks';
import { auth } from 'store/auth/selector';
import { useAppSelector } from 'store';
import {
    Icon,
    Table,
    Input,
    Badge,
    Button,
    Select,
    DotsDropdown,
    CustomCalendar,
    DocumentActivityPanel,
} from 'components';

import { IFormattedActivityItem, IFormattedTask, ITrackFormattedItem } from 'store/tasks/tasksType';
import { statusToBadgeType } from 'utils/mocks/myTasks';
import { IColumn } from 'types/tableTypes';
import { IDropdownItem } from 'components';

const Tasks: React.FC = () => {
    const navigate = useNavigate();
    const t = useRouteTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [currentActivity, setCurrentActivity] = useState<IFormattedActivityItem[]>([]);
    const { data: user } = useAppSelector(auth.user)

    const [params, setParams] = useState({
        limit: 10,
        page: 1,
        search: '',
        status: null,
        date: null,
    });

    const debouncedSearch = useDebounce(params.search, 400);

    const { data, isSuccess, isLoading, isFetching } = useGetTasksQuery({
        page: params.page,
        limit: params.limit,
        search: debouncedSearch,
        status: params.status,
        date: params.date,
    });
    const [sendReminder] = useSendReminderMutation();
    const [cancelTask] = useCancelTaskMutation();

    const NO_DATA_MESSAGE = {
        textOne: t('noDataTitle'),
        textTwo: t('noDataMessage'),
    };

    const handleParamsChange = (value: string | number | Date[], type: PARAMS) => {
        setParams((prevState) => ({
            ...prevState,
            [type]: value,
        }));
    };

    const isCompleted = (row: IFormattedTask) => {
        return row.children.every(item =>
            item.activity.every(act => act.isDone),
        );
    };


    const MENU_ITEMS: IDropdownItem[] = [
        {
            label: 'SendReminder',
            icon: 'Forward',
            onClick: (row: IFormattedTask) => {
                if (!isCompleted(row) && row.children[0].status !== 'canceled') {
                    sendReminder({ taskId: row.id });
                } else {
                    toast.error(ERROR_MESSAGES.REMINED_COMPLETED_TASK);
                }
            },
        },
        {
            label: 'CancelRequest',
            icon: 'RecycleBin',
            onClick: (row: IFormattedTask) => {
                if (!isCompleted(row) && row.children[0].status !== 'canceled') {
                    cancelTask({ taskId: row.id });
                } else {
                    toast.error(ERROR_MESSAGES.CANCEL_COMPLETED_TASK);
                }
            },
        },
        {
            label: 'DownloadSignedCopy',
            icon: 'Download',
            onClick: (row: IFormattedTask) => {
                if (isCompleted(row)) {
                    window.open(`/download/${row.id}`, '_blank');
                } else {
                    toast.error(ERROR_MESSAGES.INCOMPLETE_TASK);
                }
            },
        },
    ];


    const TASKS_TABLE_COLUMN: IColumn<ITrackFormattedItem>[] = [
        { key: 'id', title: 'ID', isShow: false },
        { key: 'name', title: 'Name', className: 'w-[20%] max-md:w-[150px]' },
        {
            key: 'client',
            title: 'Client',
            className: 'w-[25%] max-md:w-[150px]',
        },
        {
            key: 'createdDate',
            title: 'CreatedDate',
            className: 'w-[25%] max-md:w-[150px]',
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
            className: 'w-[15%] max-md:w-[150px]',
        },
    ];

    return (
        <div className='pageContainer'>
            <div className='flex justify-between items-center py-[10px] mp-1'>
                <h1 className='text-white text-2xl'>{t('MyTasks')}</h1>
                {user?.Subscriptions[0].documentLimit && <Button
                    label={t('AddTask')}
                    leftIcon='Plus'
                    className='w-max'
                    onClick={() => {
                        navigate(ROUTE_PATHS.TASKS_CREATE);
                    }}
                />}
            </div>
            <div>
                <Table<ITrackFormattedItem>
                    headerSearch={
                        <Input
                            leftIcon='Search'
                            value={params.search}
                            placeholder={t('SearchDoc')}
                            className='border-none !bg-transparent w-[320px] !p-0 !max-md:w-full'
                            onChange={(value) => handleParamsChange(value, PARAMS.SEARCH)}
                        />
                    }
                    isLoading={isLoading || isFetching}
                    headerCalendar={
                        <CustomCalendar
                            value={params.date}
                            range
                            onChange={(value) => handleParamsChange(value as Date[], PARAMS.DATE)}
                            className='!max-xs:w-full'
                        />
                    }
                    headerSelect={
                        <Select
                            size='big'
                            title={t('Status')}
                            optionList={[
                                { label: t('All'), value: null },
                                { label: t('Sent'), value: TASK_STATUS.sent },
                                { label: t('Scheduled'), value: TASK_STATUS.scheduled },
                                { label: t('Viewed'), value: TASK_STATUS.viewed },
                                { label: t('Signed'), value: TASK_STATUS.signed },
                                { label: t('Canceled'), value: TASK_STATUS.canceled },
                            ]}
                            selectValue={(item) =>
                                handleParamsChange(
                                    item.value ? item.value.toLowerCase() : item.value,
                                    PARAMS.STATUS,
                                )
                            }
                            className='!w-[120px] !h-full max-sm:!w-full'
                        />
                    }
                    hasHeader
                    hasFooter
                    pageSize={params.limit}
                    currentPage={params.page}
                    columns={TASKS_TABLE_COLUMN}
                    data={
                        isSuccess
                            ? data.tasks.map((item: any) => ({
                                ...item,
                                render: () => (
                                    <div className="flex gap-2 justify-between items-center w-[100%] pr-[10px]">
                                        <div className="flex gap-2 items-center">
                                            <Icon name="FileTwo" />
                                            <span>{item.name}</span>
                                        </div>
                                        <DotsDropdown items={MENU_ITEMS} className="w-[144px]" row={item} />
                                    </div>
                                ),
                            }))
                            : []
                    }
                    totalItems={isSuccess ? data.pagination.totalCount : 0}
                    totalPages={isSuccess ? data.pagination.totalPages : 0}
                    onRowClick={(row) => {
                        setCurrentActivity(row.activity);
                        setIsOpen(!isOpen);
                    }}
                    onPageChange={(value) => handleParamsChange(value, PARAMS.PAGE)}
                    onPageSizeChange={(value) => handleParamsChange(value, PARAMS.LIMIT)}
                    noDataMessages={NO_DATA_MESSAGE}
                    tableBodyClassName='max-h-[calc(100vh-367px)] min-h-[550px] max-md:min-h-[200px]'
                />
            </div>
            <DocumentActivityPanel
                isOpen={isOpen}
                steps={currentActivity}
                setIsOpen={() => setIsOpen(false)}
                currentStepNumber={currentActivity ? currentActivity.length : 3}
            />
        </div>
    );
};

export default Tasks;
