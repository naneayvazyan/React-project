import { useActions } from 'hooks';
import PDFEditor from 'components/organismes/pdf/pdf-editor';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useGetTaskByIdQuery } from 'store/tasks/tasks';
import { getTemplateFromAws } from 'utils/aws';
import toast from 'react-hot-toast';
import { ERROR_MESSAGES } from 'utils/consts/messages';
import { ITaskByIdData, IField } from 'store/tasks/tasksType';
import { IPlacedField } from 'store/pdf/pdfTypes';
import { EFieldType } from 'types/pdf';
import { Icon } from 'components';
import { useTranslation } from 'react-i18next';

const Download: React.FC = () => {
    const { taskId } = useParams<{ taskId: string }>();
    const [isFileLoaded, setIsFileLoaded] = useState(false);
    const { t } = useTranslation();
    const { data, isLoading } = useGetTaskByIdQuery(
        {
            taskId: taskId || '',
        },
        {
            skip: !taskId || taskId === '',
        },
    );

    const { createNewBox, selectFile } = useActions();

    const transformFieldsToPlacedFields = (fields: IField[]): IPlacedField[] => {
        return fields.map((field) => ({
            id: field.id,
            title: field.label || field.type,
            type: field.type as EFieldType,
            x: field.x,
            y: field.y,
            width: field.width,
            height: field.height,
            page: field.page,
            value: field.value || '',
            client: field.receiverId,
            sendType: field.sendType as any,
        }));
    };

    const loadFileAndSetupFields = async (taskData: ITaskByIdData) => {
        try {
            if (!taskData.file?.path || !taskData.file?.name) {
                throw new Error('Invalid file data');
            }

            const file = await getTemplateFromAws(taskData.file.path, taskData.file.name);

            selectFile(file);
            const placedFields = transformFieldsToPlacedFields(taskData.fields || []);
            createNewBox(placedFields);
            setIsFileLoaded(true);
        } catch (error) {
            console.error('Error loading file:', error);
            toast.error(ERROR_MESSAGES.DOWNLOAD_FILLED_PDF_FAILED);
        }
    };

    useEffect(() => {
        if (data && !isFileLoaded) {
            loadFileAndSetupFields(data);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data, isFileLoaded, selectFile, createNewBox]);

    return (
        <div className='min-h-screen flex items-center justify-center'>
            <div className='text-center'>
                {isLoading || !isFileLoaded ? (
                    <div className='h-[calc(100vh-120px)] flex items-center justify-center'>
                        <div className='text-center flex flex-col items-center justify-center'>
                            <Icon name='Loading' size='100' className='text-green-500 mb-4' />
                            <p className='text-white text-lg'>
                                {isLoading ? t('Loading task data') : t('Preparing your file')}
                            </p>
                        </div>
                    </div>
                ) : (
                    <div dir='ltr' className='w-full flex justify-center mt-[20px]'>
                        <div className='h-full w-[90%] max-md:!w-full'>
                            <PDFEditor active='signing' showDownload />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Download;
