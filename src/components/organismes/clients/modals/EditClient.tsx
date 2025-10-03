import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import { useEditClientMutation } from 'store/clients/clients';
import { SUCCESS_MESSAGES } from 'utils/consts/messages';
import { useModalContext } from 'hooks';

import Button from 'components/atoms/Button';
import Input from 'components/atoms/Input';

import { MODAL_CONTEXT_KEY, TClientModal } from 'layouts/provider/type';
import { ICreateClient } from './type';
import { IClientRow } from 'types';
import { useTranslation } from 'react-i18next';

const EditClient: React.FC = () => {
    const { setCurrentModal, dataForModals }: IUseModalContext<IClientRow, TClientModal> =
        useModalContext(MODAL_CONTEXT_KEY.CLIENTS);
    const [edit, { isLoading, isSuccess, error }] = useEditClientMutation();
    const { t: t1 } = useTranslation();
    const [form, setForm] = useState<ICreateClient>({
        name: dataForModals?.name ?? '',
        email: dataForModals?.email ?? '',
        whatsApp: dataForModals?.whatsApp ?? '',
    });

    useEffect(() => {
        if (isSuccess) {
            toast.success(t1(SUCCESS_MESSAGES.EDIT_CLIENT));
            setCurrentModal('');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSuccess]);

    const handleChange = (field: keyof ICreateClient) => (value: string) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    return (
        <div className='flex flex-col gap-5 w-full'>
            <Input
                leftIcon='User'
                value={form.name}
                placeholder={t1('Name')}
                onChange={handleChange('name')}
            />
            <div className='flex gap-5'>
                <Input
                    className='w-1/2'
                    value={form.email}
                    leftIcon='Email'
                    placeholder={t1('Email')}
                    onChange={handleChange('email')}
                />
                <Input
                    leftIcon='Phone'
                    className='w-1/2'
                    value={form.whatsApp}
                    placeholder={t1('WhatsApp Number')}
                    onChange={handleChange('whatsApp')}
                />
            </div>
            {error && 'message' in error && (
                <p className='text-red-500 text-sm text-center'>{error.message}</p>
            )}
            <div className='w-full flex justify-end mt-4'>
                <Button
                    label={t1('Done')}
                    className='w-max'
                    disabled={isLoading}
                    rightIcon='ArrowRight'
                    onClick={() => edit({ ...form, clientId: dataForModals?.id as string })}
                />
            </div>
        </div>
    );
};

export default EditClient;
