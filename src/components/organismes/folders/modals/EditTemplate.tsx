import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import { useEditTemplateMutation } from 'store/folders/folders';
import { SUCCESS_MESSAGES } from 'utils/consts/messages';
import { useModalContext } from 'hooks';

import { Button, Input } from 'components';

import { MODAL_CONTEXT_KEY, TFolderModal } from 'layouts/provider/type';
import { IEditTemplate } from 'store/folders/folderType';
import { useTranslation } from 'react-i18next';

const EditTemplate: React.FC = () => {
    const { setCurrentModal, dataForModals }: IUseModalContext<IEditTemplate, TFolderModal> =
        useModalContext(MODAL_CONTEXT_KEY.FOLDERS);
    const [editTemplate, { isLoading, isSuccess, isError, error }] = useEditTemplateMutation();
    const { t: t1 } = useTranslation();
    const { templateId, templateName } = dataForModals;

    const [value, setValue] = useState<string>(templateName.split('.')[0] ?? '');

    useEffect(() => {
        if (isSuccess) {
            toast.success(t1(SUCCESS_MESSAGES.EDIT_TEMPLATE));
            setCurrentModal('');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSuccess, isError]);

    const edit = () => {
        editTemplate({ templateId, templateName: `${value.trim().replace(/\s+/g, '')}.pdf` });
    };

    return (
        <div className='flex flex-col gap-5 w-full'>
            <Input
                label={t1('Template Name')}
                value={value}
                leftIcon='FileTwo'
                placeholder='Name'
                onChange={(value) => setValue(value.trim())}
            />
            {error && 'message' in error && (
                <p className='text-red-500 text-sm text-center'>{error.message}</p>
            )}
            <div className='w-full flex justify-end mt-4'>
                <Button
                    label={t1('Done')}
                    className='w-max'
                    onClick={edit}
                    disabled={!value}
                    isLoading={isLoading}
                    rightIcon='ArrowRight'
                />
            </div>
        </div>
    );
};

export default EditTemplate;
