import React from 'react';

import DeleteClient from 'components/organismes/clients/modals/DeleteClient';
import CreateClient from 'components/organismes/clients/modals/CreateClient';
import EditClient from 'components/organismes/clients/modals/EditClient';
import { useModalContext } from 'hooks';

import { Modal } from 'components/atoms/Modal';

import { MODAL_CONTEXT_KEY, TClientModal } from 'layouts/provider/type';
import { useTranslation } from 'react-i18next';

const ClientsModals: React.FC = () => {
    const { currentModal, setCurrentModal } = useModalContext(MODAL_CONTEXT_KEY.CLIENTS);
        const { t: t1 } = useTranslation();
    
    const modalComponents: Record<TClientModal, React.ReactNode> = {
        'create-client': <Modal
            isOpen={true}
            title={t1("Create Client")}
            children={<CreateClient />}
            className="max-w-[635px] !gap-9"
            setIsOpen={() => setCurrentModal('')}
        />,
        'edit-client': <Modal
            isOpen={true}
            title={t1("Edit Client")}
            children={<EditClient />}
            className="max-w-[635px] !gap-9"
            setIsOpen={() => setCurrentModal('')}
        />,
        'delete-client': <Modal
            isOpen={true}
            title={t1("Delete Client")}
            children={<DeleteClient />}
            className="max-w-[635px] !gap-9"
            setIsOpen={() => setCurrentModal('')}
        />,
        '': null,
    };

    return (
        <>
            {modalComponents[currentModal]}
        </>
    );
};

export default ClientsModals;