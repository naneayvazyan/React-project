import React from 'react';
import Icon from 'components/atoms/Icon';
import Button from 'components/atoms/Button';
import { CreateItemDropdown } from './CreateItemDropdown';
import { ISideBarItem } from 'types/sidebar';
import { useTranslation } from 'react-i18next';

interface SidebarFooterProps {
    isOpenSidebar: boolean;
    isOpenCreateItem: boolean;
    createItems: Array<Omit<ISideBarItem, 'isSelect' | 'options'>>;
    onSettingsClick: () => void;
    onToggleCreateItem: () => void;
    onCreateItemClick: (path: string) => void;
    createItemRef: React.RefObject<HTMLDivElement>;
}

export const SidebarFooter: React.FC<SidebarFooterProps> = ({
    isOpenSidebar,
    isOpenCreateItem,
    createItems,
    onSettingsClick,
    onToggleCreateItem,
    onCreateItemClick,
    createItemRef,
}) => {
    const { t } = useTranslation();

    return (
        <div className='flex flex-col gap-[10px] relative' ref={createItemRef}>
            <div
                onClick={onSettingsClick}
                className='w-full flex items-center gap-2 p-4 text-white cursor-pointer'
            >
                <Icon name='Settings' />
                {isOpenSidebar && <p>{t('Settings')}</p>}
            </div>

            {isOpenCreateItem && (
                <CreateItemDropdown
                    items={createItems}
                    isOpenSidebar={isOpenSidebar}
                    onItemClick={onCreateItemClick}
                />
            )}

            {isOpenSidebar ? (
                <Button
                    onClick={onToggleCreateItem}
                    leftIcon='Plus'
                    label={t('CreateItem')}
                    className='text-nowrap'
                />
            ) : (
                <Button onClick={onToggleCreateItem} leftIcon='Plus' />
            )}
        </div>
    );
};
