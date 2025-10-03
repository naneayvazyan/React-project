import React from 'react';
import Icon from 'components/atoms/Icon';
import { ISideBarItem } from '@/types/sidebar';
import { useTranslation } from 'react-i18next';

interface CreateItemDropdownProps {
    items: Array<Omit<ISideBarItem, 'isSelect' | 'options'>>;
    isOpenSidebar: boolean;
    onItemClick: (path: string) => void;
}

export const CreateItemDropdown: React.FC<CreateItemDropdownProps> = ({
    items,
    isOpenSidebar,
    onItemClick,
}) => {
    const { t } = useTranslation()
    return (
        <div className='absolute bg-neutral-950 bottom-1/2 rounded-lg flex flex-col gap-2 px-[19px] py-4 w-full'>
            {items.map((item, index) => (
                <div
                    key={index}
                    onClick={() => onItemClick(item.path!)}
                    className='flex items-center gap-2 text-white cursor-pointer py-2'
                >
                    <Icon name={item.icon} />
                    {isOpenSidebar && <p className='font-bold'>{t(item.label)}</p>}
                </div>
            ))}
        </div>
    );
};
