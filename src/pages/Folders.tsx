import { useLocation, useNavigate, useParams } from 'react-router-dom';
import React, { useState } from 'react';

import { useGetFoldersFilesQuery } from 'store/folders/folders';
import { useDebounce } from 'hooks/useDebounce';
import { useRouteTranslation } from 'hooks';
import { auth } from 'store/auth/selector';
import { useModalContext } from 'hooks';
import { useAppSelector } from 'store';

import { FolderCart, Button, Input, TemplateCart, FoldersModals, Icon } from 'components';

import { MODAL_CONTEXT_KEY } from 'layouts/provider/type';
import { ROUTE_PATHS } from 'routes/consts';

const Folders: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const t = useRouteTranslation();

    const { data: user, isSuccess } = useAppSelector(auth.user);
    const { setCurrentModal, setDataForModals } = useModalContext(MODAL_CONTEXT_KEY.FOLDERS);

    const [searchValue, setSearchValue] = useState<string>('');

    const debouncedInput = useDebounce(searchValue, 400);

    const { data } = useGetFoldersFilesQuery({ parentId: id ?? '', search: debouncedInput });

    const createFolder = () => {
        setCurrentModal('create-folder');
        setDataForModals({ id });
    };

    const isAdmin = isSuccess && user?.isAdmin;

    return (
        <div className='pageContainer !gap-[70px]'>
            <div className='flex justify-between items-start py-1 mp-1 max-md:flex-col max-md:gap-4 max-md:items-end'>
                <div className='flex flex-col gap-[40px] w-1/2 max-md:w-full'>
                    <div className='flex gap-[15px]'>
                        {location.pathname !== ROUTE_PATHS.TASKS_FOLDERS && (
                            <Icon
                                name='ArrowLeft'
                                className='text-white cursor-pointer'
                                size='28'
                                onClick={() => {
                                    navigate(-1);
                                }}
                            />
                        )}
                        <h1 className='text-white text-2xl max-md:text-lg'>
                            {t('DocumentLibrary')}
                        </h1>
                    </div>
                    {isAdmin && (
                        <Input
                            leftIcon='Search'
                            value={searchValue}
                            onChange={setSearchValue}
                            placeholder={t('SearchClient')}
                            className='max-w-[380px] w-full'
                        />
                    )}
                </div>
                {isAdmin ? (
                    <Button
                        leftIcon='Plus'
                        className='w-max'
                        label={t('CreateFolder')}
                        onClick={createFolder}
                    />
                ) : (
                    <Input
                        leftIcon='Search'
                        value={searchValue}
                        onChange={setSearchValue}
                        placeholder={t('SearchClient')}
                        className='max-w-[380px] w-full'
                    />
                )}
            </div>
            <div className='flex flex-wrap gap-[20px] max-md:gap-[10px] max-md:justify-center'>
                {data?.folders?.map((folder) => (
                    <FolderCart
                        id={folder.id}
                        key={folder.id}
                        isAdmin={isAdmin}
                        elementsCount={folder.fileCount || 0}
                        folderCount={folder.folderCount || 0}
                        folderName={folder.name}
                        onDoubleClick={(id) => navigate(`/tasks/folders/${id}`)}
                    />
                ))}
                {data?.templates?.map((template) => (
                    <TemplateCart
                        id={template.id}
                        key={template.id}
                        isAdmin={isAdmin}
                        templateName={template.name}
                        fileUrl={template.file.path}
                    />
                ))}
            </div>
            <FoldersModals />
        </div>
    );
};

export default Folders;
