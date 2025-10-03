import React from 'react';
import { useTranslation } from 'react-i18next';

interface SidebarDropdownProps {
    options: Array<{ label: string; path: string }>;
    onOptionClick: (path: string) => void;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
}

export const SidebarDropdown: React.FC<SidebarDropdownProps> = ({
    options,
    onOptionClick,
    onMouseEnter,
    onMouseLeave,
}) => {
    const { t } = useTranslation();
    return (
        <div
            className='absolute left-[70px] top-1/2 -translate-y-1/2 ml-2 z-50 rtl:left-auto rtl:right-[80px]'
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            <div className='relative bg-gray-800 text-gray-450 text-base rounded-lg px-8 py-2 flex flex-col gap-2 shadow-lg'>
                <div className='absolute left-0 top-1/2 -translate-y-1/2 -ml-[6px] w-0 h-0 border-y-[5px] border-y-transparent border-r-[6px] border-r-gray-800 rtl:left-auto rtl:right-0 rtl:ml-0 rtl:mr-[6px] rtl:border-r-0 rtl:border-l-[6px] rtl:border-l-gray-800' />
                {options.map((option, i) => (
                    <div
                        key={i}
                        onClick={() => onOptionClick(option.path)}
                        className='cursor-pointer hover:text-white whitespace-nowrap'
                    >
                        {t(option.label)}
                    </div>
                ))}
            </div>
        </div>
    );
};
