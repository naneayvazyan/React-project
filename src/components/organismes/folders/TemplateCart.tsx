import React, { useState } from 'react';

import { useModalContext, useResponsive } from 'hooks';

import { Icon, DotsDropdown } from 'components';
import { IDropdownItem } from 'components'

import { MODAL_CONTEXT_KEY } from 'layouts/provider/type';

interface IFileCartProps {
    id: string;
    fileUrl: string;
    templateName: string;
    isAdmin?: boolean;
}

const TemplateCart: React.FC<IFileCartProps> = ({ isAdmin, templateName, fileUrl, id }) => {
    const { setCurrentModal, setDataForModals } = useModalContext(MODAL_CONTEXT_KEY.FOLDERS)
    const { isMobile } = useResponsive();

    const [iframeLoaded, setIframeLoaded] = useState(false);
    const [loadError, setLoadError] = useState(false);

    const MENU_ITEMS: IDropdownItem[] = [
        {
            label: 'Edit',
            icon: 'Edit',
            onClick: () => {
                setCurrentModal('edit-template')
                setDataForModals({ templateId: id, templateName: templateName.split('.')[0] });
            },
        },
        {
            label: 'Delete',
            icon: "RecycleBin",
            onClick: () => {
                setCurrentModal('delete-template')
                setDataForModals({ templateId: id, templateName: templateName.split('.')[0] });
            },
        },
    ];

    const handleIframeLoad = () => {
        setIframeLoaded(true);
    };

    const handleIframeError = () => {
        setLoadError(true);
    };

    const sendFile = () => {
        setCurrentModal('send-file')
        setDataForModals({ templateId: id });
    }

    const handleTemplateClick = () => {
        sendFile();
    };

    return (
        <div
            className="select-none cursor-pointer max-w-[186px] max-h-[203px] max-md:max-w-[140px] max-md:max-h-[180px]"
            onDoubleClick={!isMobile ? sendFile : undefined}
            onClick={isMobile ? handleTemplateClick : undefined}
        >
            <div className={`max-h-full p-[18px] border border-gray-900 rounded-lg relative ${isAdmin && '!pt-[45px]'} `}>
                <div className={`overflow-hidden border relative border-gray-900 rounded shadow max-w-[151px] max-h-[203px] max-md:max-w-[105px]  ${isAdmin ? 'max-md:max-h-[120px]' : "max-md:max-h-[180px]"}`}>
                    <iframe
                        src={fileUrl}
                        title="file"
                        onLoad={handleIframeLoad}
                        onError={handleIframeError}
                        className="pointer-events-none"
                    />
                    {(!iframeLoaded || loadError) && (
                        <div className="absolute inset-0 flex items-center justify-center bg-neutral-900">
                            <Icon name="Document" size="48" className="text-green-450" />
                        </div>
                    )}
                </div>

                {
                    isAdmin &&
                    <div className="absolute top-[6px] right-[6px]">
                        <DotsDropdown items={MENU_ITEMS} className="!w-[161px]" />
                    </div>
                }
                <div
                    className="p-3 bg-gray-950 w-full absolute bottom-0 left-0 flex gap-[10px] items-center justify-start">
                    <Icon name="Document" size="20" className="text-green-450" />
                    <span className="text-sm text-white truncate max-w=[185px]">{templateName}</span>
                </div>
            </div>
        </div>
    );
};

export default TemplateCart;