import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import { useEditFolderMutation } from 'store/folders/folders';
import { SUCCESS_MESSAGES } from 'utils/consts/messages';
import { useModalContext } from 'hooks';

import { Button, Input } from 'components';

import { IDeleteFolder } from 'components/organismes/folders/modals/type';
import { MODAL_CONTEXT_KEY, TFolderModal } from 'layouts/provider/type';
import { useTranslation } from 'react-i18next';

const EditFolder: React.FC = () => {
    const { setCurrentModal, dataForModals }: IUseModalContext<IDeleteFolder, TFolderModal> =
        useModalContext(MODAL_CONTEXT_KEY.FOLDERS);
    const [editFolder, { isLoading, isSuccess }] = useEditFolderMutation();
    const { t: t1 } = useTranslation();
    const [folderName, setFolderName] = useState<string>(dataForModals.folderName);

    useEffect(() => {
        if (isSuccess) {
            toast.success(t1(SUCCESS_MESSAGES.EDIT_FOLDER));
            setCurrentModal('');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSuccess]);

    return (
        <div className='flex flex-col gap-5 w-full'>
            <Input
                label={t1('Folder Name')}
                value={folderName}
                leftIcon='Folder'
                placeholder='Name'
                onChange={setFolderName}
            />
            <div className='w-full flex justify-end mt-4'>
                <Button
                    label={t1('Done')}
                    className='w-max'
                    isLoading={isLoading}
                    disabled={!folderName}
                    rightIcon='ArrowRight'
                    onClick={() => editFolder({ folderId: dataForModals.id, folderName })}
                />
            </div>
        </div>
    );
};

export default EditFolder;
