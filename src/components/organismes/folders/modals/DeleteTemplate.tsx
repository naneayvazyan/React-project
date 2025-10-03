import React, { useEffect } from 'react';
import toast from 'react-hot-toast';

import { useDeleteTemplateMutation } from 'store/folders/folders';
import { SUCCESS_MESSAGES } from 'utils/consts/messages';
import { useModalContext } from 'hooks';

import { Button, Input } from 'components';

import { MODAL_CONTEXT_KEY, TFolderModal } from 'layouts/provider/type';
import { IEditTemplate } from 'store/folders/folderType';
import { useTranslation } from 'react-i18next';

const DeleteTemplate: React.FC = () => {
    const { setCurrentModal, dataForModals }: IUseModalContext<IEditTemplate, TFolderModal> =
        useModalContext(MODAL_CONTEXT_KEY.FOLDERS);
    const [deleteTemplate, { isLoading, isSuccess }] = useDeleteTemplateMutation();
    const { t: t1 } = useTranslation();
    const { templateName, templateId } = dataForModals;

    useEffect(() => {
        if (isSuccess) {
            toast.success(t1(SUCCESS_MESSAGES.DELETE_TEMPLATE));
            setCurrentModal('');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSuccess]);

    return (
        <div className='flex flex-col gap-5 w-full'>
            <Input
                disabled={true}
                label={t1('Template Name')}
                value={templateName}
                leftIcon='FileTwo'
                placeholder='Name'
                onChange={() => null}
            />
            <div className='w-full flex justify-end mt-4'>
                <Button
                    label={t1('Done')}
                    className='w-max'
                    isLoading={isLoading}
                    rightIcon='ArrowRight'
                    onClick={() => deleteTemplate({ templateId })}
                />
            </div>
        </div>
    );
};

export default DeleteTemplate;
