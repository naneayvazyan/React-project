import React from 'react';

import { Icon } from 'components'

import { useTranslation } from 'react-i18next';

const CARD_CONFIG = {
    SENT: {
        COLOR: 'ShadowCardBlue',
        TEXT: 'Sent',
        ICON: 'Telegram',
    },
    VIEWED: {
        COLOR: 'ShadowCardOrange',
        TEXT: 'Viewed',
        ICON: 'EyeCheck',
    },
    SIGNED: {
        COLOR: 'ShadowCardGreen',
        TEXT: 'Signed',
        ICON: 'Check',
    },
} as const;

interface IDashboardCard {
    status: keyof typeof CARD_CONFIG;
    count: number;
    isLoading?: boolean;
}

const DashboardCard: React.FC<IDashboardCard> = ({ status, count, isLoading = false }) => {
    const values = CARD_CONFIG[status];
    const { t } = useTranslation();

    if (isLoading) {
        return (
            <div className='flex flex-col gap-2 relative border border-neutral-925 px-4 py-[18px] rounded-lg w-max min-w-[calc((100%-20px)/3)] max-xs:max-w-[calc((100%-20px)/3)]'>
                <div className='absolute top-0 left-0 w-full h-full bg-neutral-925 animate-pulse rounded-lg' />
                <div className='flex justify-between items-center w-full'>
                    <div className='h-[28px] w-[40px] bg-neutral-800 rounded animate-pulse' />
                    <div className='flex items-center justify-center border border-neutral-925 rounded-xl w-10 h-10 bg-neutral-800 animate-pulse' />
                </div>
                <div className='h-4 w-[60px] bg-neutral-800 rounded animate-pulse' />
            </div>
        );
    }

    return (
        <div className='flex flex-col gap-2 relative border border-neutral-925 px-4 py-[18px] rounded-lg w-max min-w-[120px] max-xs:min-w-[calc((100%-20px)/3)]'>
            <Icon
                name={values.COLOR}
                size='100%'
                className='absolute top-0 left-0 w-full z-[1]'
            />
            <div className='flex justify-between items-center w-full'>
                <p className='text-white text-[28px] font-bold max-xs:text-xl'>{count}</p>
                <div className='flex items-center justify-center border border-neutral-925 rounded-xl w-10 h-10 max-xs:w-8 max-xs:h-8'>
                    <Icon name={values.ICON} color='#282624' />
                </div>
            </div>
            <p className='text-gray-450 text-sm font-medium'>{t(values.TEXT)}</p>
        </div>
    );
};

export default DashboardCard;