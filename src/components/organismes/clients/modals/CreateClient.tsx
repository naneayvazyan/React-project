import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import { useCreateClientMutation } from 'store/clients/clients';
import { SUCCESS_MESSAGES } from 'utils/consts/messages';
import { useModalContext } from 'hooks';

import Button from 'components/atoms/Button';
import Input from 'components/atoms/Input';

import { MODAL_CONTEXT_KEY } from 'layouts/provider/type';
import { ICreateClient } from './type';
import { useTranslation } from 'react-i18next';

const CreateClient: React.FC = () => {
    const { setCurrentModal } = useModalContext(MODAL_CONTEXT_KEY.CLIENTS);
    const [create, { isLoading, isSuccess, error }] = useCreateClientMutation();
    const { t } = useTranslation();
    const [form, setForm] = useState<ICreateClient>({
        name: '',
        email: '',
        whatsApp: '',
    });

    useEffect(() => {
        if (isSuccess) {
            toast.success(t(SUCCESS_MESSAGES.CREATE_CLIENT));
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
                placeholder={t('Name')}
                onChange={handleChange('name')}
            />
            <div className='flex gap-5'>
                <Input
                    leftIcon='Email'
                    className='w-1/2'
                    value={form.email}
                    placeholder={t('Email')}
                    onChange={handleChange('email')}
                />
                <Input
                    leftIcon='Phone'
                    className='w-1/2'
                    value={form.whatsApp}
                    placeholder={t('WhatsApp Number')}
                    onChange={handleChange('whatsApp')}
                />
            </div>
            {error && 'message' in error && (
                <p className='text-red-500 text-sm text-center'>{error.message}</p>
            )}
            <div className='w-full flex justify-end mt-4'>
                <Button
                    label={t('Done')}
                    className='w-max'
                    disabled={isLoading}
                    rightIcon='ArrowRight'
                    onClick={() => create(form)}
                />
            </div>
        </div>
    );
};

export default CreateClient;
