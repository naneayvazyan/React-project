import React from 'react';
import { useModalContext } from 'hooks'

import DotsDropdown, { IDropdownItem } from './DotsDropdown';
import { Icon } from 'components';

import { MODAL_CONTEXT_KEY, TFolderModal } from 'layouts/provider/type';
import { useRouteTranslation, useResponsive } from 'hooks';

interface IFolderCardProps {
    id: string
    folderName: string;
    elementsCount: string | number;
    folderCount: string | number;
    onDoubleClick: (folderName: string) => void;
    isAdmin?: boolean
}

const FolderCart: React.FC<IFolderCardProps> = ({ id, folderName, elementsCount, folderCount, onDoubleClick, isAdmin = false }) => {
    const { setCurrentModal, setDataForModals } = useModalContext(MODAL_CONTEXT_KEY.FOLDERS);
    const t = useRouteTranslation()
    const { isMobile } = useResponsive();

    const mutationFolder = (type: TFolderModal) => {
        setCurrentModal(type)
        setDataForModals({ id, folderName });
    }

    const handleFolderClick = () => {
        onDoubleClick(id);
    };

    const MENU_ITEMS: IDropdownItem[] = [
        {
            label: 'Edit',
            icon: 'Edit',
            onClick: () => mutationFolder('edit-folder'),
        },
        {
            label: 'Delete',
            icon: "RecycleBin",
            onClick: () => mutationFolder('delete-folder'),
        },
    ];

    return (
        <div
            className="select-none flex flex-col items-center max-w-[186px] max-h-[203px] cursor-pointer relative border border-[#1F1F21] rounded-[15px] max-md:max-w-[140px] max-md:max-h-[180px]"
            onDoubleClick={!isMobile ? () => onDoubleClick(id) : undefined}
            onClick={isMobile ? handleFolderClick : undefined}
        >
            {
                isAdmin && <div className='absolute top-4 right-3 max-md:top-2 max-md:right-2'><DotsDropdown items={MENU_ITEMS} className='!w-[161px]' /></div>
            }
            <Icon name="Folder" className="w-[186px] h-[171px] max-md:max-w-[150px] max-md:max-h-[180px]" />
            <div className="w-full flex flex-col gap-2 text-white px-4 pb-4 -mt-[35px]">
                <p className="text-center text-base truncate max-w-full px-1">{folderName}</p>
                <div className='w-full flex gap-[8px] justify-center items-start'>
                <p className="text-center text-sm text-gray-450">{elementsCount} {t('items')}</p>
                <p className="text-center text-sm text-gray-450">{folderCount} {t('folders')}</p>
                </div>
            </div>
        </div>
    );
};

export default FolderCart;
