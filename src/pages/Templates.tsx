import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Table, Button, Input, Icon, DotsDropdown, IDropdownItem, FoldersModals } from 'components';

import { useRouteTranslation, useDebounce, useModalContext } from 'hooks';
import { useGetTemplatesWithFoldersQuery } from 'store/folders/folders';
import { auth } from 'store/auth/selector';
import { useAppSelector } from 'store';

import { ROUTE_PATHS } from 'routes/consts';
import { PARAMS } from 'utils/enum';

import { MODAL_CONTEXT_KEY } from 'layouts/provider/type';
import { TemplateRowType } from 'utils/mocks/template';
import { IColumn } from 'types/tableTypes';

const Templates: React.FC = () => {
    const navigate = useNavigate();
    const t = useRouteTranslation();
    const { setCurrentModal, setDataForModals } = useModalContext(MODAL_CONTEXT_KEY.FOLDERS);

    const {data:user} = useAppSelector(auth.user)
    const NO_DATA_MESSAGE = {
        textOne: t('noDataTitle'),
        textTwo: t('noDataMessage'),
    };

    const [params, setParams] = useState({
        limit: 10,
        page: 1,
        search: '',
    });

    const debouncedSearch = useDebounce(params.search, 400);

    const { data, isSuccess, isLoading } = useGetTemplatesWithFoldersQuery({
        page: params.page,
        limit: params.limit,
        search: debouncedSearch,
    });

    const handleParamsChange = (value: string | number, type: PARAMS) => {
        setParams((prevState) => ({
            ...prevState,
            [type]: value,
        }));
    };

    const MENU_ITEMS: IDropdownItem[] = [
        {
            label: 'UseTemplate',
            icon: 'DocumentExport',
            onClick: (data) => {
                navigate(ROUTE_PATHS.TASKS_CREATE, {
                    state: {
                        templateId: data.id,
                    },
                });
                setCurrentModal('');
            },
        },
        {
            label: 'Edit',
            icon: 'Edit',
            onClick: (data) => {
                setCurrentModal('edit-template');
                setDataForModals({ templateId: data.id, templateName: data.name.split('.')[0] });
            },
        },
        {
            label: 'Delete',
            icon: 'RecycleBin',
            onClick: (data) => {
                setCurrentModal('delete-template');
                setDataForModals({ templateId: data.id, templateName: data.name.split('.')[0] });
            },
        },
    ];

    const TEMPLATE_TABLE_COLUMN: IColumn<TemplateRowType>[] = [
        { key: 'id', title: 'ID', isShow: false },
        { key: 'name', title: 'Name', className: 'max-md:!w-[200px]' },
        {
            key: 'createdDate',
            title: 'CreatedDate',
            className: 'max-md:!w-[200px]',
        },
        {
            key: 'actions',
            title: 'Actions',
            render: (_, row) => <DotsDropdown items={MENU_ITEMS} className='w-[144px]' row={row} />,
            className: '!w-[150px] !text-center',
        },
    ];
    return (
        <div className='pageContainer'>
            <div className='flex justify-between items-center py-[10px] mp-1'>
                <h1 className='text-white text-2xl'>{t('MyTemplates')}</h1>
                <div className='flex gap-3'>
                    {user?.isAdmin && <Button
                        label={t('CreateTemplate')}
                        leftIcon='Plus'
                        className='w-max'
                        onClick={() => {
                            navigate(ROUTE_PATHS.TEMPLATE_CREATE);
                        }}
                    />}
                </div>
            </div>
            <div>
                <Table<TemplateRowType>
                    headerSearch={
                        <Input
                            leftIcon='Search'
                            placeholder={t('SearchTemplate')}
                            className='border-none !bg-transparent w-[320px] !p-0'
                            onChange={(value) => handleParamsChange(value, PARAMS.SEARCH)}
                        />
                    }
                    hasHeader
                    hasFooter
                    pageSize={20}
                    currentPage={1}
                    columns={TEMPLATE_TABLE_COLUMN}
                    noDataMessages={NO_DATA_MESSAGE}
                    data={
                        isSuccess
                            ? data.result.map((item) => ({
                                  ...item,
                                  render: () => (
                                      <div className='flex gap-2 items-center'>
                                          <Icon name='File' />
                                          <span>{item.name}</span>
                                      </div>
                                  ),
                              }))
                            : []
                    }
                    isLoading={isLoading}
                    tableBodyClassName='max-h-[calc(100vh-345px)]'
                    totalItems={isSuccess ? data.pagination.total : 0}
                    totalPages={isSuccess ? data.pagination.totalPages : 0}
                    onPageChange={(value) => handleParamsChange(value, PARAMS.PAGE)}
                    onPageSizeChange={(value) => handleParamsChange(value, PARAMS.LIMIT)}
                />
            </div>
            <FoldersModals />
        </div>
    );
};

export default Templates;
