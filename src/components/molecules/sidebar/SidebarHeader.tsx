import React from 'react';
import Icon from 'components/atoms/Icon';
import Logo from 'components/atoms/Logo';

interface SidebarHeaderProps {
    isOpenSidebar: boolean;
    onToggleSidebar: () => void;
}

export const SidebarHeader: React.FC<SidebarHeaderProps> = ({ isOpenSidebar, onToggleSidebar }) => {
    return (
        <div className='flex items-center justify-between w-full'>
            {isOpenSidebar && (
                <div className='flex items-center gap-[18px]'>
                    <Logo imageName="logoText" height={50} width={200} />
                </div>
            )}
            <div
                className={`flex items-center justify-center w-9 h-9 bg-neutral-950 rounded-lg text-gray-400 ${
                    !isOpenSidebar && 'ml-[10px]'
                }`}
            >
                <Icon name='SidebarToggle' className='cursor-pointer' onClick={onToggleSidebar} />
            </div>
        </div>
    );
};
