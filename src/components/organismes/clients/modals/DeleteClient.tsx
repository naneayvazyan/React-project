import React, { useEffect } from 'react';
import toast from 'react-hot-toast';

import { useDeleteClientMutation } from 'store/clients/clients';
import { SUCCESS_MESSAGES } from 'utils/consts/messages';
import { useModalContext } from 'hooks';

import Button from 'components/atoms/Button';
import Input from 'components/atoms/Input';

import { MODAL_CONTEXT_KEY, TClientModal } from 'layouts/provider/type';
import { IClientRow } from 'types';
import { useTranslation } from 'react-i18next';

const DeleteClient: React.FC = () => {
    const { setCurrentModal, dataForModals }: IUseModalContext<IClientRow, TClientModal> =
        useModalContext(MODAL_CONTEXT_KEY.CLIENTS);
    const [deleteClient, { isLoading, isSuccess }] = useDeleteClientMutation();
    const { t: t1 } = useTranslation();
    useEffect(() => {
        if (isSuccess) {
            toast.success(t1(SUCCESS_MESSAGES.DELETE_CLIENT));
            setCurrentModal('');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSuccess]);

    return (
        <div className='flex flex-col gap-5 w-full'>
            <Input
                disabled={true}
                leftIcon='User'
                placeholder={t1('Name')}
                onChange={() => null}
                value={dataForModals?.name}
            />
            <div className='flex gap-5'>
                <Input
                    disabled={true}
                    className='w-1/2'
                    onChange={() => null}
                    value={dataForModals?.email}
                    leftIcon='Email'
                    placeholder={t1('Email')}
                />
                <Input
                    disabled={true}
                    leftIcon='Phone'
                    className='w-1/2'
                    onChange={() => null}
                    placeholder={t1('WhatsApp Number')}
                    value={dataForModals?.whatsApp}
                />
            </div>
            <div className='w-full flex justify-end mt-4'>
                <Button
                    label={t1('Done')}
                    className='w-max'
                    disabled={isLoading}
                    rightIcon='ArrowRight'
                    onClick={() => deleteClient({ clientId: dataForModals?.id as string })}
                />
            </div>
        </div>
    );
};

export default DeleteClient;
