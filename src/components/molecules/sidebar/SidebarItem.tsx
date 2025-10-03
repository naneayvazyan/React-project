import React from 'react';
import Icon from 'components/atoms/Icon';
import { SidebarDropdown } from './SidebarDropdown';
import { SidebarSubItems } from './SidebarSubItems';
import { ISideBarItem } from 'types/sidebar';
import { useTranslation } from 'react-i18next';

interface SidebarItemProps {
    item: ISideBarItem;
    index: number;
    activeTabIndex: number;
    isOpenSidebar: boolean;
    isOpenSelect: boolean;
    openSlidebarIndex: number;
    onItemClick: (index: number, path?: string) => void;
    onMouseEnter: (index: number, hasOptions: boolean) => void;
    onMouseLeave: () => void;
    onDropdownMouseEnter: () => void;
    onDropdownMouseLeave: () => void;
    onToggleSelect: () => void;
    onOptionClick: (path: string) => void;
}

export const SidebarItem: React.FC<SidebarItemProps> = ({
    item,
    index,
    activeTabIndex,
    isOpenSidebar,
    isOpenSelect,
    openSlidebarIndex,
    onItemClick,
    onMouseEnter,
    onMouseLeave,
    onDropdownMouseEnter,
    onDropdownMouseLeave,
    onToggleSelect,
    onOptionClick,
}) => {

    const { t } = useTranslation();
    return (
        <div
            onClick={() => onItemClick(index, item.path)}
            className={`w-full flex flex-col cursor-pointer p-4 text-gray-450 rounded-lg duration-300 transition-all relative z-5 ${index === activeTabIndex && 'text-white'
                } ${isOpenSelect && openSlidebarIndex === index ? 'bg-gray-800 rounded-lg' : ''}`}
            onMouseEnter={() => onMouseEnter(index, !!item.options)}
            onMouseLeave={onMouseLeave}
        >
            <div
                className='flex items-center justify-between'
                onClick={() => item.options && isOpenSidebar && onToggleSelect()}
            >
                <div className='flex items-center gap-2'>
                    <Icon name={item.icon} />
                    {isOpenSidebar && <p className='font-bold'>{t(item.label)}</p>}
                </div>
                {item.isSelect && (
                    <Icon
                        name='ArrowDown'
                        className={`${isOpenSelect && 'rotate-180'} duration-300 transition-all`}
                    />
                )}
            </div>

            {isOpenSelect && openSlidebarIndex === index && !isOpenSidebar && item.options && (
                <SidebarDropdown
                    options={item.options}
                    onOptionClick={onOptionClick}
                    onMouseEnter={onDropdownMouseEnter}
                    onMouseLeave={onDropdownMouseLeave}
                />
            )}

            <SidebarSubItems
                options={item.options || []}
                isOpen={isOpenSelect && openSlidebarIndex === index && isOpenSidebar}
                onOptionClick={onOptionClick}
            />
        </div>
    );
};
