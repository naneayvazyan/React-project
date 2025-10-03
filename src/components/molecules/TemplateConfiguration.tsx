import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';

import { ERROR_MESSAGES, SUCCESS_MESSAGES } from 'utils/consts/messages';
import { useRouteTranslation, useDebounce, useActions } from 'hooks';
import { TEMPLATE_API } from 'store/endpoints';
import { HEADERS } from 'utils/consts/headers';
import { ROUTE_PATHS } from 'routes/consts';
import { useAppSelector } from 'store';
import axiosApi from 'config/axiosApi';

import { Button, Input, Select } from 'components'

import { ISendTemplateFields } from 'store/template/templateTypes';
import { IOption } from '../atoms/Select';
import PDFEditor from '../organismes/pdf/pdf-editor';

export const TemplateConfiguration: React.FC = () => {
    const [templateName, setTemplateName] = useState<string>('');
    const [folder, setFolder] = useState<IOption>({} as IOption);
    const [searchValue, setSearchValue] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { t: t1 } = useTranslation();

    const { searchedFolders } = useAppSelector((state) => state.template);
    const { selectedFile, boxState } = useAppSelector((state) => state.pdf);

    const { getFolders, clearTemplateState } = useActions();
    const debouncedInput = useDebounce(searchValue, 400);
    const navigate = useNavigate();

    const sendTemplate = async () => {
        try {
            setIsLoading(true);
            const formatedFields: ISendTemplateFields[] = boxState.map((box) => {
                return {
                    label: box.title || box.type,
                    height: box.height,
                    width: box.width,
                    page: box.page,
                    type: box.type,
                    x: box.x,
                    y: box.y,
                };
            });
            const formData = new FormData();

            formData.append('file', selectedFile!);
            formData.append('templateName', `${templateName.trim().replace(/\s+/g, '')}.pdf`);
            formData.append('folderId', folder.value);
            formData.append('fields', JSON.stringify(formatedFields));

            const data = await axiosApi.post(
                `templates/${TEMPLATE_API.SEND}`,
                formData,
                HEADERS.FORMDATA,
            );
            if (data.status === 200) {
                clearTemplateState();
                toast.success(t1(SUCCESS_MESSAGES.CREATE_TEMPLATE));
                navigate(ROUTE_PATHS.DASHBOARD, { replace: true });
            } else {
                toast.error(t1(ERROR_MESSAGES.CREATE_TEMPLATE));
            }
        } catch (error) {
            toast.error(t1(ERROR_MESSAGES.CREATE_TEMPLATE));
        }
        setIsLoading(false);
    };

    useEffect(() => {
        if (debouncedInput.trim()) {
            getFolders(debouncedInput);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedInput]);

    const t = useRouteTranslation();

    return (
        <div className='pl-[78px] pr-5 pb-5 flex gap-[40px] h-full'>
            <div className='w-[60%] h-full'>
                <PDFEditor />
            </div>
            <div className='w-[40%] h-full border pb-5 border-gray-900 rounded-[20px] bg-gray-950 flex flex-col justify-between'>
                <div className='flex flex-col gap-[30px]'>
                    <p className='text-2xl text-center text-white pt-5 px-5'>{t('Configure')}</p>
                    <div className='flex flex-col itens-start justify-start mt-[17px] gap-5'>
                        <div className='w-full flex justify-between gap-5 px-5 flex-col'>
                            <Input
                                leftIcon='Template'
                                onChange={setTemplateName}
                                value={templateName}
                                className='bg-transparent'
                                placeholder={t1('Template name')}
                            />
                            <Select
                                size='big'
                                title={t1('Folder')}
                                optionList={searchedFolders.map((folder) => ({
                                    value: folder.id,
                                    label: folder.name,
                                }))}
                                selectValue={(item) => setFolder(item)}
                                className='!w-full !h-full'
                                leftIcon='Folder'
                                searchValue={searchValue}
                                setSearchValue={setSearchValue}
                                searchable
                            />
                        </div>
                    </div>
                </div>
                <div className='flex w-full justify-end px-5'>
                    <Button
                        className='w-max'
                        label={t1('Save')}
                        onClick={sendTemplate}
                        disabled={isLoading || !searchValue || !templateName}
                        rightIcon={isLoading ? 'Loading' : 'ArrowRight'}
                    />
                </div>
            </div>
        </div>
    );
};
