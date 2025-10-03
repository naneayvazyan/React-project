import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useGetClientsQuery } from 'store/clients/clients';
import { ROUTE_PATHS } from 'routes/consts';
import { useModalContext, useRouteTranslation } from 'hooks';
import { PARAMS } from 'utils/enum';
import { isEmpty } from 'utils';

import DotsDropdown, { IDropdownItem } from 'components/molecules/DotsDropdown';
import ClientsModals from 'components/organismes/clients/modals/ClientsModals';
import Table from 'components/molecules/Table';
import Button from 'components/atoms/Button';
import Input from 'components/atoms/Input';

import { MODAL_CONTEXT_KEY } from 'layouts/provider/type';
import { IColumn } from 'types/tableTypes';
import { IClientRow } from 'types';

const Clients: React.FC = () => {
  const navigate = useNavigate();
  const { setCurrentModal, setDataForModals } = useModalContext(MODAL_CONTEXT_KEY.CLIENTS);
  const t = useRouteTranslation()
  const [params, setParams] = useState({
    limit: 10,
    page: 1,
    search: '',
  });

  const { data, isSuccess, isLoading } = useGetClientsQuery({
    page: params.page,
    limit: params.limit,
    search: params.search
  })

  const handleParamsChange = (value: string | number, type: PARAMS) => {
    setParams(prevState => ({
      ...prevState,
      [type]: value
    }))
  };

  const MENU_ITEMS: IDropdownItem[] = [
    {
      label: 'Edit',
      icon: 'Edit',
      onClick: (row: IClientRow) => {
        setCurrentModal("edit-client")
        setDataForModals(row);
      },
    },
    {
      label: 'Delete',
      icon: "RecycleBin",
      onClick: (row: IClientRow) => {
        setCurrentModal("delete-client")
        setDataForModals(row);
      },
    },
  ];

  const CLIENT_TABLE_COLUMN: IColumn<IClientRow>[] = [
    { key: 'id', title: 'ID', isShow: false },
    { key: 'name', title: 'Name', className: 'md:!w-[30%] !w-[150px]' },

    {
      key: 'email',
      title: 'Email',
      className: 'md:!w-[30%] !w-[150px]',
    },
    {
      key: 'whatsApp',
      title: 'Whats App',
      className: 'md:!w-[30%] !w-[150px]',
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (_, row) => <DotsDropdown items={MENU_ITEMS} className="!w-[144px]" row={row} />,
      className: '!w-[150px] !text-center',
    },
  ];

  const NO_DATA_MESSAGE = {
    textOne:t('noDataTitle'),
    textTwo: t('noDataMessage')
  }

  return (
    <div className="pageContainer">
      <div className="flex justify-between items-center py-[10px] mp-1 max-sm:flex-col max-sm:gap-5">
        <h1 className="text-white text-2xl">{t('Clients')}</h1>
        <div className="flex gap-3 max">
          <Button
            label={t("AddMultiple")}
            leftIcon="UsersAdd"
            className="w-max"
            onClick={() => {
              navigate(ROUTE_PATHS.CREATE_MULTIPLE_CLIENTS);
            }}
          />
          <Button
            label={t("AddClient")}
            leftIcon="Plus"
            className="w-max"
            onClick={() => {
              setCurrentModal("create-client");
            }}
          />
        </div>
      </div>
      <div>
        <Table<IClientRow>
          headerSearch={
            <Input
              leftIcon="Search"
              value={params.search}
              placeholder={t('SearchClient')}
              className="border-none !bg-transparent w-[320px] !p-0"
              onChange={(value) => handleParamsChange(value, PARAMS.SEARCH)}
            />
          }
          hasHeader
          isLoading={isLoading}
          pageSize={params.limit}
          currentPage={params.page}
          columns={CLIENT_TABLE_COLUMN}
          noDataMessages={NO_DATA_MESSAGE}
          data={isSuccess ? data.clients : []}
          tableBodyClassName="max-h-[650px] min-h-[580px] max-xs:min-h-[200px]"
          totalItems={isSuccess ? data.pagination.total : 0}
          totalPages={isSuccess ? data.pagination.totalPages : 0}
          hasFooter={!isLoading && (isSuccess ? !isEmpty(data.clients) : false)}
          onPageChange={(value) => handleParamsChange(value, PARAMS.PAGE)}
          onPageSizeChange={(value) => handleParamsChange(value, PARAMS.LIMIT)}
        />
      </div>
      <ClientsModals />
    </div>
  );
};

export default Clients;
