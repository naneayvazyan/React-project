import React from 'react';

import Icon from 'components/atoms/Icon';

interface SidebarActiveIndicatorProps {
    activeTabIndex: number;
    isOpenSidebar: boolean;
    isOpenSelect: boolean;
    isMobile?: boolean;
}

export const SidebarActiveIndicator: React.FC<SidebarActiveIndicatorProps> = ({
    activeTabIndex,
    isOpenSidebar,
    isOpenSelect,
    isMobile = false,
}) => {
    return (
        <div
            className={`absolute h-[56px] duration-300 transition-all bg-neutral-950 rounded-lg ${
                isMobile ? 'w-[calc(100%-60px)]' : 'w-full'
            }`}
            style={{
                top: `${
                    activeTabIndex * 66 +
                    (isOpenSidebar ? +isOpenSelect * 76 : 0) +
                    (isMobile ? 30 : 0)
                }px`,
            }}
        >
            <Icon name='SidebarItemLight' className='absolute left-0 h-full w-[35px] rtl:left-auto rtl:right-0 rtl:rotate-180' />
        </div>
    );
};
