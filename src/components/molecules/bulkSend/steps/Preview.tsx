import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import { useActions, useDebounce, useModalContext, useRouteTranslation } from 'hooks';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from 'utils/consts/messages';
import { useGetTemplatesQuery } from 'store/template/templates';
import { parseCSVFile, transformRawContacts } from 'utils/CSV';
import { CLIENT_TABLE_DATA } from 'utils/mocks/clients';
import { isEmpty } from 'utils';

import {
    Table,
    Icon,
    Input,
    Button,
    Select,
    UploadInput,
    DotsDropdown,
    IDropdownItem,
    FileUploadInstructions,
} from 'components';
import MultiClientsModals from 'components/organismes/multipleClients/modals/MultiClientsModals';

import { MODAL_CONTEXT_KEY, TMultiClientModal } from 'layouts/provider/type';
import { ITemplate } from 'store/template/templateTypes';
import { IOption } from 'components/atoms/Select';
import { IClientTableData } from 'types/clients';
import { IColumn } from 'types/tableTypes';
import { v4 as uuidv4 } from 'uuid';
import { useTranslation } from 'react-i18next';

interface IBulkSendPreviewProps {
    createBulkTask: (jobId: string, templateId: string, clients: IClientTableData[]) => void;
}

const BulkSendPreview: React.FC<IBulkSendPreviewProps> = ({ createBulkTask }) => {
    const t = useRouteTranslation();
    const {
        setDataForModals,
        dataForModals,
        setCurrentModal,
        currentModal,
    }: IUseModalContext<IClientTableData, TMultiClientModal> = useModalContext(
        MODAL_CONTEXT_KEY.MULTI_CLIENTS,
    );
    const { downloadCsvTemplate } = useActions();

    const [file, setFile] = useState<File | null>(null);
    const [isResetTable, setIsResetTable] = useState(false);
    const [searchValue, setSearchValue] = React.useState<string>('');
    const [clientTableData, setClientTableData] = useState<IClientTableData[]>([]);
    const [selectedValue, setSelectedValue] = useState<IOption | null>(null);
    const [filteredClientData, setFilteredClientData] = useState<IClientTableData[]>([]);
    const [selectedClientData, setSelectedClientData] = useState<IClientTableData[]>([]);
    const { t: t1 } = useTranslation();

    const debouncedInput = useDebounce(searchValue, 400);
    const hasData = !!clientTableData.length;

    const { data, isSuccess } = useGetTemplatesQuery({
        page: 1,
        limit: 100,
        search: debouncedInput,
    });

    useEffect(() => {
        if (file) handleCSV(file);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [file]);

    useEffect(() => {
        if (dataForModals) {
            setClientTableData((prevState) =>
                prevState.map((client) =>
                    client.id === dataForModals.id ? dataForModals : client,
                ),
            );
        }
    }, [dataForModals, currentModal]);

    const formattedTemplates = (data: ITemplate[]) => {
        return data.reduce((acc: IOption[] | [], curr) => {
            return [
                ...acc,
                {
                    label: curr.name,
                    value: curr.id,
                },
            ];
        }, []);
    };

    const handleCSV = async (file: File) => {
        try {
            const data = await parseCSVFile(file, ['name', 'email', 'whatsApp']);
            const transformed = transformRawContacts(data);

            setClientTableData(transformed);
        } catch (error) {
            setFile(null);
            toast.error(`${t1(ERROR_MESSAGES.CSV_PARSE)}-${t1(error as string)}`);
        }
    };

    const handleClientDelete = (row: IClientTableData) => {
        setClientTableData((prevState) => prevState.filter((client) => client.id !== row.id));
        toast.success(t1(SUCCESS_MESSAGES.DELETE_CLIENT));
    };

    const handleClientEdit = (row: IClientTableData) => {
        setDataForModals(row);
        setCurrentModal('edit-multi-client');
    };

    const handleClientSearch = (value: string): (() => void) => {
        const timeoutId = setTimeout(() => {
            const searchTerm = value.trim().toLowerCase();

            const filteredResults = clientTableData.filter(
                (item) =>
                    item.name.toLowerCase().includes(searchTerm) ||
                    item.email.toLowerCase().includes(searchTerm),
            );

            setFilteredClientData(filteredResults);
        }, 300);

        return () => clearTimeout(timeoutId);
    };

    const resetClientsStates = () => {
        setIsResetTable(true);
        setFilteredClientData([]);
        setSelectedClientData([]);
        setClientTableData([]);
        setSelectedValue(null);
        setFile(null);
        setSearchValue('');

        setTimeout(() => {
            setIsResetTable(false);
        }, 100);
    };

    const handleSubmitCSV = async () => {
        if (isEmpty(selectedClientData) || !selectedValue) {
            toast.error(t1(ERROR_MESSAGES.NO_SELECTION));
            return;
        }

        const uuid = uuidv4();
        createBulkTask(uuid, selectedValue.value, selectedClientData);
    };

    const MENU_ITEMS: IDropdownItem[] = [
        {
            label: 'Edit',
            icon: 'Edit',
            onClick: (row: IClientTableData) => handleClientEdit(row),
        },
        {
            label: 'Delete',
            icon: 'RecycleBin',
            onClick: (row: IClientTableData) => handleClientDelete(row),
        },
    ];

    const CLIENT_TABLE_COLUMN: IColumn<IClientTableData>[] = [
        { key: 'id', title: 'ID', isShow: false },
        { key: 'name', title: 'Name', className: 'md:!w-[25%] !w-[150px]' },

        {
            key: 'email',
            title: 'Email',
            className: 'md:!w-[30%] !w-[150px]',
        },
        {
            key: 'whatsApp',
            title: 'Whats App',
            className: 'md:!w-[29%] !w-[150px]',
        },
        {
            key: 'actions',
            title: 'Actions',
            render: (_, row) => (
                <DotsDropdown items={MENU_ITEMS} className='!w-[144px]' row={row} />
            ),
            className: '!w-[150px] !text-center max-md:!w-[100px]',
        },
    ];

    return (
        <div className='h-full flex flex-col gap-[30px]'>
            <div className='flex gap-[20px] items-center h-[310px] max-md:flex-col-reverse max-md:h-max'>
                <div className='w-[55%] flex flex-col gap-5 max-md:w-full max-lg:w-[45%]'>
                    <UploadInput file={file} setFile={setFile} className='h-[215px]' accept='.csv' placeholder='DragAndDropCSV'/>
                    <Select
                        size='big'
                        searchable
                        leftIcon='Content'
                        searchValue={searchValue}
                        selectValue={setSelectedValue}
                        setSearchValue={setSearchValue}
                        className='!max-w-[530px] !h-full max-md:!max-w-full'
                        label={t('SelectTemplate')}
                        title={t('SearchTemplate')}
                        emptyMessage={t('emptyMessage')}
                        optionList={isSuccess ? formattedTemplates(data.data) : []}
                    />
                </div>
                <div className='w-[45%] h-full max-md:w-full max-lg:w-[55%]'>
                    <FileUploadInstructions onClickDownload={downloadCsvTemplate} />
                </div>
            </div>

            <div className='flex justify-between items-center'>
                <h1 className='text-white text-2xl'>{t('Preview')}</h1>
                {hasData && (
                    <Button
                        label={t('Add')}
                        rightIcon='ArrowRight'
                        className='w-max'
                        onClick={handleSubmitCSV}
                    />
                )}
            </div>

            <div className='relative !rounded-lg'>
                <Table<IClientTableData>
                    headerSearch={
                        <Input
                            onChange={handleClientSearch}
                            leftIcon='Search'
                            placeholder='Search client...'
                            className='border-none !bg-transparent w-[320px] !p-0'
                        />
                    }
                    headerActions={
                        <div
                            className='w-8 h-8 p-[6px] rounded-xl border border-neutral-925 flex items-center justify-center cursor-pointer'
                            onClick={resetClientsStates}
                        >
                            <Icon name='RecycleBin' size='20' className='text-red-750' />
                        </div>
                    }
                    hasHeader
                    enableCheckbox
                    isReset={isResetTable}
                    columns={CLIENT_TABLE_COLUMN}
                    onSelectionChange={(selected) => setSelectedClientData(selected)}
                    tableBodyClassName={`max-h-[calc(100vh-675px)] ${!hasData && '!rounded-lg'}`}
                    data={
                        isSuccess && !isEmpty(clientTableData)
                            ? !isEmpty(filteredClientData)
                                ? filteredClientData
                                : clientTableData
                            : CLIENT_TABLE_DATA
                    }
                />

                {!hasData && (
                    <div className='absolute inset-0 z-10 bg-neutral-900/20 backdrop-blur-[7px] !rounded-lg' />
                )}
                <MultiClientsModals />
            </div>
        </div>
    );
};

export default BulkSendPreview;
