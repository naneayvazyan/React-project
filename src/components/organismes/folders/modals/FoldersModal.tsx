import React from 'react';

import { useModalContext } from 'hooks';

import { EditFolder, DeleteFolder, SendFile, CreateFolder, EditTemplate, Modal, DeleteTemplate } from 'components';

import { MODAL_CONTEXT_KEY, TFolderModal } from 'layouts/provider/type';
import { useTranslation } from 'react-i18next';

const FoldersModals: React.FC = () => {
    const { currentModal, setCurrentModal } = useModalContext(MODAL_CONTEXT_KEY.FOLDERS);
    const { t: t1 } = useTranslation();
    const closeModal = () => setCurrentModal('')

    const modalComponents: Record<TFolderModal, React.ReactNode> = {
        'create-folder': <Modal
            isOpen={true}
            title={t1("Create Folder")}
            children={<CreateFolder />}
            className="max-w-[635px] !gap-9"
            setIsOpen={closeModal}
        />,
        'edit-folder': <Modal
            isOpen={true}
            title={t1("Edit Client")}
            children={<EditFolder />}
            className="max-w-[635px] !gap-9"
            setIsOpen={closeModal}
        />,
        'delete-folder': <Modal
            isOpen={true}
            title={t1("Delete Client")}
            children={<DeleteFolder />}
            className="max-w-[635px] !gap-9"
            setIsOpen={closeModal}
        />,
        'edit-template': <Modal
            isOpen={true}
            children={<EditTemplate />}
            className="max-w-[635px] !p-5"
            setIsOpen={closeModal}
        />,
        'delete-template': <Modal
            isOpen={true}
            children={<DeleteTemplate />}
            className="max-w-[635px] !p-5"
            setIsOpen={closeModal}
        />,
        'send-file': <Modal
            isOpen={true}
            children={<SendFile />}
            className="max-w-[635px] !p-5"
            setIsOpen={closeModal}
        />,
        '': null,
    };

    return (
        <>
            {modalComponents[currentModal]}
        </>
    );
};

export default FoldersModals;