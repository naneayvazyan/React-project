import React, { useEffect, useState } from 'react';
import { BOTTOM_STEPS } from 'utils/consts/steps';
import { useAppDispatch } from 'store';
import { useActions } from 'hooks/useActions';
import { useLocation } from 'react-router-dom';
import { getTemplateById } from 'store/pdf/pdfService';
import BottomSteps from 'components/molecules/BottomSteps';
import { useRouteTranslation } from 'hooks';
import PDFEditor from 'components/organismes/pdf/pdf-editor';
import { useAppSelector } from 'store';
import AssignRecipientForm from 'components/molecules/createTasks/AssignRecipientForm';
import SendConfiurationForm from 'components/molecules/createTasks/SendConfiurationForm';

const CreateTask: React.FC = () => {
    const { state } = useLocation();
    const [file, setFile] = useState<File | null>(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const t = useRouteTranslation();
    const { selectFile, clearTemplateState } = useActions();
    const dispatch = useAppDispatch();
    const { selectedFile } = useAppSelector((state) => state.pdf);
    useEffect(() => {
        if (file) {
            selectFile(file);
            setFile(null);
        }
    }, [file, selectFile]);

    useEffect(() => {
        if (state?.templateId) {
            setIsLoading(true);
            setErrorMessage('');
            dispatch(getTemplateById(state.templateId))
                .unwrap()
                .then(() => {
                    setIsLoading(false);
                    setCurrentStep(1);
                })
                .catch((err: any) => {
                    setIsLoading(false);
                    setErrorMessage(err?.message || t('Failed to load template'));
                });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state?.templateId, dispatch]);

    useEffect(() => {
        return () => {
            clearTemplateState();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    useEffect(() => {
        if (!selectedFile) {
            setCurrentStep(0)
        }
    }, [selectedFile])

    if (isLoading) {
        return (
            <div className='h-[calc(100vh-80px)] flex items-center justify-center'>
                <div className='text-center'>
                    <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-green-450 mx-auto mb-4'></div>
                    <p className='text-white'>{t('LoadingTemplate')}</p>
                </div>
            </div>
        );
    }

    if (errorMessage) {
        return (
            <div className='h-[calc(100vh-80px)] flex items-center justify-center'>
                <div className='text-center text-red-600'>
                    <p>
                        {t('Error loading template:')} {t(errorMessage)}
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className='h-[calc(100vh-80px)] relative'>
            <div className='h-[calc(100%-135px)] max-md:h-full'>
                <div className={`h-full ${currentStep !== 0 ? 'pl-[78px] pr-5 pb-5 flex gap-[40px] max-md:pl-[12px] pt-5' : ''}`}>
                    <div className={`h-full ${currentStep !== 0 ? 'w-[60%] max-md:hidden' : ''}`}>
                        <PDFEditor
                            className='px-[30px] gap-[30px] justify-center max-sm:px-2 max-md:!h-full'
                            showLeftSideBar={currentStep === 0}
                            showRightSideBar={currentStep === 0}
                            isEditable={currentStep === 0}
                            {...(currentStep === 0
                                ? { onButtonClick: () => setCurrentStep(1) }
                                : {})}
                            step={currentStep}
                        />
                    </div>

                    {currentStep === 1 && (
                        <div className='w-[40%] h-full max-md:!w-full'>
                            <AssignRecipientForm setCurrentStep={setCurrentStep} />
                        </div>
                    )}
                    {currentStep === 2 && (
                        <div className='w-[40%] h-full max-md:!w-full'>
                            <SendConfiurationForm />
                        </div>
                    )}
                </div>
            </div>
            <BottomSteps steps={BOTTOM_STEPS} currentStep={currentStep} />
        </div>
    );
};

export default CreateTask;
