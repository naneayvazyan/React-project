import React from 'react';
import { useTranslation } from 'react-i18next';

interface IBadge {
    type: 'SENT' | 'VIEWED' | 'SIGNED' | 'SCHEDULED' | "CANCELED"
}

const BADGE_CONFIG = {
    SENT: {
        BG: 'bg-[#3B82F61C]',
        BORDER: 'border-[#3B82F699]',
        SHADOW: 'shadow-[0_4px_16px_#3B82F640]',
        TEXT: 'Sent',
    },
    VIEWED: {
        BG: 'bg-[#A271172C]',
        BORDER: 'border-[#A2711799]',
        SHADOW: 'shadow-[0_4px_16px_#A2711740]',
        TEXT: 'Viewed',
    },
    SIGNED: {
        BG: 'bg-[#17A25F1C]',
        BORDER: 'border-[#17A25F99]',
        SHADOW: 'shadow-[0_4px_16px_#17A25F40]',
        TEXT: 'Signed',
    },
    SCHEDULED: {
        BG: 'bg-[#64748B1C]',
        BORDER: 'border-[#64748B99]',
        SHADOW: 'shadow-[0_4px_16px_#64748B40]',
        TEXT: 'Scheduled',
    },
    CANCELED: {
        BG: 'bg-[#EF44441C]', 
        BORDER: 'border-[#EF444499]', 
        SHADOW: 'shadow-[0_4px_16px_#EF444440]',
        TEXT: 'Canceled',
    },
} as const;

const Badge: React.FC<IBadge> = ({ type }) => {
    const { BG, BORDER, SHADOW, TEXT } = BADGE_CONFIG[type];
    const { t } = useTranslation();
    return (
        <div
            className={`p-2 w-[74px] rounded-[8px] text-white text-sm font-medium text-center border flex items-center justify-center ${BG} ${BORDER} ${SHADOW} max-xs:!p-1`}
            role='status'
            aria-label={TEXT}
        >
            {t(TEXT)}
        </div>
    );
};

export default Badge;
