import Select, { IOption } from 'components/atoms/Select';
import Button from 'components/atoms/Button';
import React, { useEffect, useState } from 'react';
import Icon from 'components/atoms/Icon';
import Table from '../Table';
import { AssignRowType, getAssignRecipientTableColumn } from 'utils/mocks/assignRecipient';
import { useAppSelector } from 'store';
import { useActions, useModalContext } from 'hooks';
import { EConfigType } from 'types/pdf';
import { useDebounce } from 'hooks/useDebounce';
import { useRouteTranslation } from 'hooks';
import ClientsModals from 'components/organismes/clients/modals/ClientsModals';
import { MODAL_CONTEXT_KEY } from 'layouts/provider/type';

interface IAssignRecipientForm {
    setCurrentStep?: React.Dispatch<React.SetStateAction<number>>;
}
const AssignRecipientForm: React.FC<IAssignRecipientForm> = ({ setCurrentStep }) => {
    const [configType, setConfgiType] = useState<EConfigType>(EConfigType.EMAIL);
    const { setCurrentModal } = useModalContext(MODAL_CONTEXT_KEY.CLIENTS);

    const [searchValue, setSearchValue] = useState<string>('');
    const { boxState, openedConfigurationIndex } = useAppSelector((state) => state.pdf);
    const { clients } = useAppSelector((state) => state.client);
    const t = useRouteTranslation();
    const [formatedTableData, setFormatedTableData] = useState<AssignRowType[]>(
        boxState.map((box, index) => {
            return {
                id: index + '',
                client: box.client || '-',
                field: box.title || box.type,
                type: box.type,
            };
        }),
    );

    const { openConfiguration, searchClients, setClientToBox } = useActions();
    const debouncedInput = useDebounce(searchValue, 400);

    const selectedValue = (item: IOption) => {
        formatedTableData[openedConfigurationIndex!].client = item.label;
        setFormatedTableData(formatedTableData);
        setClientToBox({ index: openedConfigurationIndex!, clientId: item.value, sendType: configType });
        openConfiguration(null);
    };

    useEffect(() => {
        if (debouncedInput.trim()) {
            searchClients({ type: configType, value: debouncedInput });
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedInput]);

    return (
        <div className='w-full h-max border pb-5 border-gray-900 rounded-[20px] bg-gray-950 flex flex-col gap-[10px] justify-between '>
            <div className='flex flex-col gap-[30px]'>
                <p className='text-2xl text-center text-white pt-5 px-5'>{t('AssignRecipient')}</p>
                <div className='flex flex-col itens-start justify-start mt-[17px] gap-5'>
                    <span className='text-lg text-white px-5'>{t('Fields')}</span>
                    <Table<AssignRowType>
                        data={formatedTableData}
                        columns={getAssignRecipientTableColumn(
                            openedConfigurationIndex,
                            openConfiguration,
                        )}
                        tableBodyClassName='!rounded-b-lg max-h-[309px]'
                    />
                </div>
                {openedConfigurationIndex !== null && (
                    <div className='flex flex-col gap-5 itens-start justify-start px-5'>
                        <span className='text-lg text-white'>{t('Configuration')}</span>
                        <div className='flex gap-5'>
                            <Button
                                label={t('Email')}
                                variant='transparent'
                                onClick={() => setConfgiType(EConfigType.EMAIL)}
                                className={`${configType === EConfigType.EMAIL ? 'border-green-450' : ''
                                    } items-center justify-center max-w-[185px]`}
                                leftIcon='Email'
                            />
                            <Button
                                label={t('WhatsApp')}
                                variant='transparent'
                                onClick={() => setConfgiType(EConfigType.WHATSAPP)}
                                className={`${configType === EConfigType.WHATSAPP ? 'border-green-450' : ''
                                    } items-center justify-center max-w-[185px]`}
                                leftIcon='WhatsApp'
                            />
                        </div>
                        <div className='flex justify-between gap-5 mt-[10px] max-md:mb-[10px]'>
                            <Select
                                size='big'
                                title={t('SelectRecipient')}
                                optionList={clients.map((client) => ({
                                    label:
                                        configType === EConfigType.EMAIL
                                            ? `${client.email!}(${client.name})`
                                            : `${client.whatsApp!}(${client.name})`,
                                    value: client.id,
                                }))}
                                selectValue={(item) => selectedValue(item)}
                                className='!w-full !h-full'
                                emptyMessage={t('emptyMessage')}
                                leftIcon='User'
                                searchValue={searchValue}
                                setSearchValue={setSearchValue}
                                searchable
                            />
                            <div
                                className='!w-[130px] min-w-[130px] h-[42px] gap-[12px] p-2 rounded-xl border border-neutral-925 flex items-center justify-center cursor-pointer max-md:hidden'
                                onClick={() => {
                                    setCurrentModal('create-client');
                                }}
                            >
                                <Icon name='UserAdd' size='20' className='text-white' />
                                <span className='text-white text-sm font-bold'>
                                    {t('NewClient')}
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <div className='flex w-full justify-end px-5 max-md:justify-between'>
                <div
                    className='!w-[130px] min-w-[130px] h-[42px] gap-[12px] p-2 rounded-xl border border-neutral-925  items-center justify-center cursor-pointer hidden max-md:flex'
                    onClick={() => {
                        setCurrentModal('create-client');
                    }}
                >
                    <Icon name='UserAdd' size='20' className='text-white' />
                    <span className='text-white text-sm font-bold'>
                        {t('NewClient')}
                    </span>
                </div>
                <Button
                    label={t('Continue')}
                    rightIcon='ArrowRight'
                    className='w-max'
                    onClick={() => setCurrentStep && setCurrentStep(2)}
                    disabled={boxState.some((box) => !box.client)}
                />
            </div>
            <ClientsModals />
        </div>
    );
};

export default AssignRecipientForm;
