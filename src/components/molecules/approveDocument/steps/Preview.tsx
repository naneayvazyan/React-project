import React, { useEffect } from 'react';
import { pdfjs } from 'react-pdf';
import { useNavigate } from 'react-router-dom';
import Button from 'components/atoms/Button';
import Icon from 'components/atoms/Icon';
import { ROUTE_PATHS } from 'routes/consts';
import { useActions } from 'hooks';
import PDFEditor from 'components/organismes/pdf/pdf-editor';
import { useTranslation } from 'react-i18next';

import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import 'react-resizable/css/styles.css';

pdfjs.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL}/pdf.worker.min.js`;

interface IPreviewProps { }
const Preview: React.FC<IPreviewProps> = () => {
    const { clearTemplateState } = useActions();
    const navigate = useNavigate();
    const { t } = useTranslation();

    useEffect(() => {
        return () => {
            clearTemplateState();
        };
    }, [clearTemplateState]);

    return (
        <div className='w-full h-full flex flex-col items-center justify-start gap-10 max-md:gap-0'>
            <div className='flex gap-[23px] items-center mt-[60px] max-md:flex-col max-md:mb-[20px]'>
                <Icon name='Success' size='38' className='text-green-450' />
                <h1 className='text-2xl text-white max-md:text-lg max-md:text-center'>
                    {t('DocumentFilledSuccess')}
                </h1>
                {
                    <div className='text-white fixed bottom-[150px] right-[20px] max-md:bottom-auto max-md:static'>
                        <Button
                            label={t('Done')}
                            rightIcon='Done'
                            className='w-max'
                            onClick={() => {
                                clearTemplateState();
                                navigate(ROUTE_PATHS.DASHBOARD);
                            }}
                        />
                    </div>
                }
            </div>

            <div dir='ltr' className='w-full flex justify-center'>
                <div className='h-[calc(100vh-250px)] w-[70%] max-md:!w-full'>
                    <PDFEditor active='signing' />
                </div>
            </div>
        </div>
    );
};

export default Preview;
