import React, { useState } from 'react';
import toast from 'react-hot-toast';

import { SUCCESS_MESSAGES } from 'utils/consts/messages';
import { useModalContext } from 'hooks';

import Button from 'components/atoms/Button';
import Input from 'components/atoms/Input';

import { MODAL_CONTEXT_KEY, TMultiClientModal } from 'layouts/provider/type';
import { IClientTableData } from 'types/clients';
import { useTranslation } from 'react-i18next';

const EditClient: React.FC = () => {
    const {
        setCurrentModal,
        setDataForModals,
        dataForModals,
    }: IUseModalContext<IClientTableData, TMultiClientModal> = useModalContext(
        MODAL_CONTEXT_KEY.MULTI_CLIENTS,
    );
    const { t: t1 } = useTranslation();
    const [form, setForm] = useState<Omit<IClientTableData, 'actions' | 'id'>>({
        name: dataForModals?.name ?? '',
        email: dataForModals?.email ?? '',
        whatsApp: dataForModals?.whatsApp ?? '',
    });

    const handleChange =
        (field: keyof Omit<IClientTableData, 'actions' | 'id'>) => (value: string) => {
            setForm((prev) => ({ ...prev, [field]: value }));
        };

    const submit = () => {
        setDataForModals({
            ...dataForModals,
            name: form.name,
            email: form.email,
            whatsApp: form.whatsApp,
        });
        toast.success(t1(SUCCESS_MESSAGES.EDIT_CLIENT));
        setCurrentModal('');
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
            {/*{error && 'message' in error && <p className='text-red-500 text-sm text-center'>{error.message}</p>}*/}
            <div className='w-full flex justify-end mt-4'>
                <Button label={t1('Done')} className='w-max' rightIcon='ArrowRight' onClick={submit} />
            </div>
        </div>
    );
};

export default EditClient;
