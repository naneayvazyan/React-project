import React from 'react';

import { useModalContext } from 'hooks';
import { downloadCSV } from 'utils/CSV';
import { STATUS } from 'utils/enum';

import { Icon, Button } from 'components';

import { MODAL_CONTEXT_KEY, TMultiClientModal } from 'layouts/provider/type';
import { IImportResult, ModalState } from 'types/clients';
import { useTranslation } from 'react-i18next';

const CreateClientsResult: React.FC<{ status: STATUS }> = ({ status }) => {
    const { dataForModals }: IUseModalContext<IImportResult[], TMultiClientModal> = useModalContext(MODAL_CONTEXT_KEY.MULTI_CLIENTS);
    const { t: t1 } = useTranslation();
    const resultUIDetails: ModalState = {
        [STATUS.FAILED]: {
            icon: <Icon name="Fail" size="100px" color="#A22C17" />,
            text: 'Failed to create some clients',
        },
        [STATUS.SUCCESS]: {
            icon: <Icon name="Success" size="100px" color="#17A25F" />,
            text: 'Clients successfully created',
        },
    };

    return (
        <div className="w-full h-full flex flex-col relative z-[5] pb-[40px] max-sm:px-[30px]">
            <div className="flex flex-col gap-5 items-center">
                {resultUIDetails[status].icon}
            </div>
            <h2 className="text-white text-3xl max-sm:text-xl pt-[20px] text-center">
                {t1(resultUIDetails[status].text)}
            </h2>
            {status === STATUS.FAILED && <div className="flex flex-col justify-center">
                <p className="text-[#707070] font-[16px] pt-[15px] pb-[20px] text-center">{t1("Download CSV for details")}</p>
                <Button
                    className="max-w-[140px] m-auto"
                    label={t1("Download")}
                    rightIcon="Download"
                    onClick={() => downloadCSV(dataForModals)}
                    variant="transparent"
                />
            </div>}
        </div>
    );
};

export default CreateClientsResult;
