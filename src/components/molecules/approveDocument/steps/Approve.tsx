import React, { useEffect } from 'react';
import { pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import 'react-resizable/css/styles.css';
import Button from 'components/atoms/Button';
import { useAppSelector } from 'store';
import Icon from 'components/atoms/Icon';
import { useTranslation } from 'react-i18next';
import PDFEditor from 'components/organismes/pdf/pdf-editor';
import { useSearchParams } from 'react-router-dom';
import { useActions } from 'hooks';

pdfjs.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL}/pdf.worker.min.js`;

interface IApproveProps {
    setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
}
const Approve: React.FC<IApproveProps> = ({ setCurrentStep }) => {
    const { isLoading, boxState, selectedFile } = useAppSelector((state) => state.pdf);
    const { t } = useTranslation();
    const {
        getApprovalTemplate,
        setTaskAndClientIds,
    } = useActions();
    const [searchParams, setSearchParams] = useSearchParams();
    const clientId = searchParams.get('clientId');
    const taskId = searchParams.get('taskId');
    useEffect(() => {
        if (clientId && taskId) {
            setTaskAndClientIds({ taskId, clientId });
            getApprovalTemplate({ clientId, taskId });

            const newParams = new URLSearchParams(searchParams);
            newParams.delete('clientId');
            newParams.delete('taskId');

            setSearchParams(newParams);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [clientId, taskId]);
    if (isLoading) {
        return (
            <div className='h-[calc(100vh-120px)] flex items-center justify-center'>
                <div className='text-center flex flex-col items-center justify-center'>
                    <Icon name='Loading' size='100' className='text-green-500 mb-4' />
                    <p className='text-white text-lg'>{t('LoadingDocument')}</p>
                </div>
            </div>
        );
    }

    return (
        <div className='w-full h-full flex flex-col items-center justify-start'>
            <h1 className='text-2xl text-white mt-[60px] mb-10 max-md:text-lg max-md:text-center max-md:mb-[10px] '>
                {(!isLoading && boxState && selectedFile) ? t('ApproveMessage') : t("AlreadySigned")}
            </h1>
            {
                (!isLoading && boxState && selectedFile) && (
                    <>
                        {
                            <div className='text-white fixed bottom-[130px] right-[20px] max-md:bottom-auto max-md:static max-md:mb-[10px]'>
                                <Button
                                    label={t('Continue')}
                                    rightIcon='ArrowRight'
                                    className='w-max'
                                    onClick={() => {
                                        setCurrentStep && setCurrentStep(1);
                                    }}
                                />
                            </div>
                        }
                        <div dir='ltr'>
                            <div className='h-[calc(100vh-250px)]'><PDFEditor isDiagonalLines/></div>
                        </div>
                    </>
                )
            }

        </div>
    );
};

export default Approve;
