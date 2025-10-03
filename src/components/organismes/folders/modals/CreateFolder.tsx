import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import { useCreateFolderMutation } from 'store/folders/folders';
import { SUCCESS_MESSAGES } from 'utils/consts/messages';
import { useModalContext } from 'hooks';

import { Button, Input } from 'components';

import { MODAL_CONTEXT_KEY, TFolderModal } from 'layouts/provider/type';
import { useTranslation } from 'react-i18next';

const CreateFolder: React.FC = () => {
    const { setCurrentModal, dataForModals }: IUseModalContext<{
        id: string | undefined
    }, TFolderModal> = useModalContext(MODAL_CONTEXT_KEY.FOLDERS);
    const [create, { isLoading, isSuccess }] = useCreateFolderMutation();
    const { t: t1 } = useTranslation();
    const [folderName, setFolderName] = useState<string>('');

    useEffect(() => {
        if (isSuccess) {
            toast.success(t1(SUCCESS_MESSAGES.CREATE_FOLDER));
            setCurrentModal('');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSuccess]);

    return (
        <div className="flex flex-col gap-5 w-full">
            <Input
                label={t1("Folder Name")}
                value={folderName}
                leftIcon="Folder"
                placeholder="Name"
                onChange={setFolderName}
            />
            <div className="w-full flex justify-end mt-4">
                <Button
                    label={t1("Done")}
                    className="w-max"
                    isLoading={isLoading}
                    rightIcon="ArrowRight"
                    disabled={!folderName}
                    onClick={() => create({ folderName, parentId: dataForModals.id ? dataForModals.id : null })}
                />
            </div>
        </div>
    );
};

export default CreateFolder;