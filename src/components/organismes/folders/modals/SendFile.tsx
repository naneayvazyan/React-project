import React from 'react';
import { useNavigate } from 'react-router-dom';

import { Button } from 'components';

import { useModalContext, useRouteTranslation } from 'hooks';
import { ROUTE_PATHS } from 'routes/consts';

import { MODAL_CONTEXT_KEY, TFolderModal } from 'layouts/provider/type';
import { ISendFile } from 'components';

const SendFile: React.FC = () => {
    const t = useRouteTranslation();
    const navigate = useNavigate();

    const { setCurrentModal, dataForModals }: IUseModalContext<ISendFile, TFolderModal> =
        useModalContext(MODAL_CONTEXT_KEY.FOLDERS);

    const send = () => {
        navigate(`${ROUTE_PATHS.TASKS_CREATE}`, {
            state: {
                templateId: dataForModals.templateId,
            },
        });
        setCurrentModal('');
    };

    return (
        <div className='flex flex-col items-center justify-center gap-[45px]'>
            <h2 className='text-white text-2xl'>{t('ReadyFile')}</h2>
            <p className='text-white text-lg font-medium text-center px-4'>
                {t('SelectedDocument')}
            </p>
            <div className='w-full flex items-center justify-end gap-4'>
                <Button
                    label={t('Cancel')}
                    className='w-max'
                    variant='transparent'
                    onClick={() => setCurrentModal('')}
                />
                <Button
                    label={t('Continue')}
                    className='w-max'
                    rightIcon='ArrowRight'
                    onClick={send}
                />
            </div>
        </div>
    );
};

export default SendFile;
