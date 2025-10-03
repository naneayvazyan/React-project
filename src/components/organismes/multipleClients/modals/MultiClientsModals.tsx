import React from 'react';

import CreatClientsResult from 'components/organismes/multipleClients/modals/CreatClientsResult';
import CreateClients from 'components/organismes/multipleClients/modals/CreatClients';
import EditClient from 'components/organismes/multipleClients/modals/EditClient';
import { useModalContext } from 'hooks';
import { STATUS } from 'utils/enum';

import { Modal } from 'components/atoms/Modal';

import { MODAL_CONTEXT_KEY, TMultiClientModal } from 'layouts/provider/type';
import { IClientTableData } from 'types/clients';
import { useTranslation } from 'react-i18next';

const MutiClientsModals: React.FC = () => {
    const {
        currentModal,
        setCurrentModal,
    }: IUseModalContext<IClientTableData, TMultiClientModal> = useModalContext(MODAL_CONTEXT_KEY.MULTI_CLIENTS);
    const { t: t1 } = useTranslation();
    const modalComponents: Record<TMultiClientModal, React.ReactNode> = {
        'edit-multi-client': <Modal
            isOpen={true}
            title={t1("Edit Client")}
            children={<EditClient />}
            className="max-w-[635px] !gap-9"
            setIsOpen={() => setCurrentModal('')}
        />,
        'creat-multi-clients': <Modal
            isOpen={true}
            className="max-w-[545] !gap-9"
            children={<CreateClients />}
            setIsOpen={() => setCurrentModal('')}
        />,
        'create-multi-clients-success': <Modal
            isOpen={true}
            className="max-w-[545] !gap-9"
            children={<CreatClientsResult status={STATUS.SUCCESS} />}
            setIsOpen={() => setCurrentModal('')}
        />,
        'create-multi-clients-failed': <Modal
            isOpen={true}
            className="max-w-[545] !gap-9"
            children={<CreatClientsResult status={STATUS.FAILED} />}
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

export default MutiClientsModals;