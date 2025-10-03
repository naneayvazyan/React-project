import React, { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

import toast from 'react-hot-toast';

import { handleCSVImportResults, parseCSVFile, transformRawContacts } from 'utils/CSV';
import { useActions, useModalContext, useRouteTranslation } from 'hooks';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from 'utils/consts/messages';
import { useExportClientsCSVMutation } from 'store/clients/clients';
import { CLIENT_TABLE_DATA } from 'utils/mocks/clients';
import { isEmpty } from 'utils';

import {
    Icon,
    Input,
    Button,
    Table,
    UploadInput,
    FileUploadInstructions,
    DotsDropdown,
} from 'components';
import MultiClientsModals from 'components/organismes/multipleClients/modals/MultiClientsModals';

import { MODAL_CONTEXT_KEY, TMultiClientModal } from 'layouts/provider/type';
import { IDropdownItem } from 'components/molecules/DotsDropdown';
import { IClientTableData, IImportResult } from 'types/clients';
import { IColumn } from 'types/tableTypes';
import { useTranslation } from 'react-i18next';

const CreateMultipleClients: React.FC = () => {
    const { downloadCsvTemplate } = useActions();
    const {
        setDataForModals,
        dataForModals,
        setCurrentModal,
        currentModal,
    }: IUseModalContext<IClientTableData, TMultiClientModal> = useModalContext(
        MODAL_CONTEXT_KEY.MULTI_CLIENTS,
    );
    const t = useRouteTranslation();
    const [sendCSV, {data, isLoading, isError, error }] = useExportClientsCSVMutation();
    const { t: t1 } = useTranslation();
    const [file, setFile] = useState<File | null>(null);
    const [isResetTable, setIsResetTable] = useState(false);
    const [clientTableData, setClientTableData] = useState<IClientTableData[]>([]);
    const [filteredClientData, setFilteredClientData] = useState<IClientTableData[]>([]);
    const [selectedClientData, setSelectedClientData] = useState<IClientTableData[]>([]);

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

    const isSomeClientsFailedToCreate = (clients: IImportResult[]) => {
        return clients.some((client) =>
            client.hasOwnProperty('imported') ? !client.imported : false,
        );
    };
    const handleSubmitCSV = async () => {
        if (isEmpty(selectedClientData)) {
            toast.error(t1(ERROR_MESSAGES.NO_SELECTION));
            return;
        }

        try {
            const uuid = uuidv4();
            setCurrentModal('creat-multi-clients');
            setDataForModals({ jobId: uuid, maxClients: selectedClientData.length });

            const csvText = await sendCSV({ clients: selectedClientData, jobId: uuid }).unwrap();
            const parsedClientData: IImportResult[] | undefined = handleCSVImportResults(csvText);

            if (!parsedClientData) {
                resetClientsStates();
                toast.error(t1(ERROR_MESSAGES.PASE_CSV_FILE));
                return;
            }

            if (isSomeClientsFailedToCreate(parsedClientData) || isError) {
                setDataForModals(parsedClientData);
                setCurrentModal('create-multi-clients-failed');
            } else {
                setCurrentModal('create-multi-clients-success');
            }

            resetClientsStates();
        } catch (error:any) {
            let errorMessage = error?.message;
            if (!errorMessage && error?.data) {
                try {
                    if (typeof error.data === 'string') {
                        const parsedData = JSON.parse(error.data);
                        errorMessage = parsedData.message;
                    } else if (error.data?.message) {
                        errorMessage = error.data.message;
                    }
                } catch (parseError) {
                    console.error('Failed to parse error data:', parseError); 
                }
            }
            if (!errorMessage) {
                errorMessage = t1(ERROR_MESSAGES.CREATE_BATCH_CLIENTS);
            }
            toast.error(errorMessage);
            setCurrentModal('');
        }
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

    const handleClientDelete = (row: IClientTableData) => {
        setClientTableData((prevState) => prevState.filter((client) => client.id !== row.id));
        toast.success(t1(SUCCESS_MESSAGES.DELETE_CLIENT));
    };

    const handleClientEdit = (row: IClientTableData) => {
        setDataForModals(row);
        setCurrentModal('edit-multi-client');
    };

    const resetClientsStates = () => {
        setIsResetTable(true);
        setFilteredClientData([]);
        setSelectedClientData([]);
        setClientTableData([]);
        setFile(null);

        setTimeout(() => {
            setIsResetTable(false);
        }, 100);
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

    const showPreview = clientTableData.length > 0;

    return (
        <div className='pageContainer flex flex-col gap-8'>
            <h1 className='text-white text-2xl'>{t('ImportCSV')}</h1>
            <div className='flex gap-5 items-center h-[310px] max-md:flex-col max-md:h-max'>
                <div className='w-[55%] max-md:w-full max-lg:w-[45%]'>
                    <UploadInput file={file} setFile={setFile} className='h-full' accept='.csv' placeholder='DragAndDropCSV' />
                </div>
                <div className='w-[45%] h-full max-md:w-full max-lg:w-[55%]'>
                    <FileUploadInstructions onClickDownload={downloadCsvTemplate} />
                </div>
            </div>
            <div className='flex justify-between items-center'>
                <h2 className='text-white text-2xl'>{t('Preview')}</h2>
                {showPreview && (
                    <Button
                        label={t1('Add')}
                        className='w-max'
                        rightIcon='ArrowRight'
                        disabled={isLoading}
                        onClick={handleSubmitCSV}
                    />
                )}
            </div>
            <div className='relative rounded-lg'>
                <Table<IClientTableData>
                    headerSearch={
                        <Input
                            leftIcon='Search'
                            onChange={handleClientSearch}
                            placeholder={t1('Search client...')}
                            className='w-[320px] !p-0 !bg-transparent border-none'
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
                    tableBodyClassName={`!max-h-[280px] min-h-[600px]  ${!showPreview && '!rounded-lg'}`}
                    onSelectionChange={(selected) => setSelectedClientData(selected)}
                    data={
                        showPreview
                            ? !isEmpty(filteredClientData)
                                ? filteredClientData
                                : clientTableData
                            : CLIENT_TABLE_DATA
                    }
                />
                {!showPreview && (
                    <div className='absolute inset-0 z-10 bg-neutral-900/20 backdrop-blur-[7px] rounded-lg' />
                )}
            </div>
            <MultiClientsModals />
        </div>
    );
};

export default CreateMultipleClients;
