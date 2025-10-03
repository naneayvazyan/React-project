import { useRouteTranslation } from 'hooks';
import React from 'react';

interface ISigningSummary {
    todayCount?: number;
    weekCount?: number;
    isLoading?: boolean;
}

const SigningSummary: React.FC<ISigningSummary> = (
    {
        todayCount,
        weekCount,
        isLoading = false,
    },
) => {
    const t = useRouteTranslation();

    if (isLoading) {
        return (
            <div
                className="flex gap-2 relative border border-neutral-925 px-5 py-[10px] rounded-lg w-max min-w-[155px] h-full max-xs:w-full">
                <div
                    className="h-full flex flex-col items-center justify-center gap-[10px] pr-[22px] rtl:pr-0 rtl:pl-[22px] max-xs:w-[50%]">
                    <div className="h-[28px] w-[40px] bg-neutral-800 rounded animate-pulse" />
                    <div className="h-4 w-[60px] bg-neutral-800 rounded animate-pulse" />
                </div>
                <div
                    className="h-full flex flex-col items-center justify-center gap-[10px] pl-[22px] border-l border-neutral-925 rtl:border-r rtl:pr-[22px] rtl:pl-0 rtl:border-l-0 max-xs:w-[50%]">
                    <div className="h-[28px] w-[40px] bg-neutral-800 rounded animate-pulse" />
                    <div className="h-4 w-[60px] bg-neutral-800 rounded animate-pulse" />
                </div>
            </div>
        );
    }

    return (
        <div className="flex gap-2 relative border border-neutral-925 px-5 py-[10px] rounded-lg w-max min-w-[155px] h-full max-xs:w-full">
            <div
                className="h-full flex flex-col items-center justify-center gap-[10px] pr-[22px] rtl:pr-0 rtl:pl-[22px] max-xs:w-[50%]">
                <span className="text-white text-[28px] font-bold">{todayCount}</span>
                <span className="text-gray-450 text-sm">{t('SignedToday')}</span>
            </div>
            <div
                className="h-full flex flex-col items-center justify-center gap-[10px] pl-[22px] border-l border-neutral-925 rtl:border-r rtl:pr-[22px] rtl:pl-0 rtl:border-l-0 max-xs:w-[50%]">
                <span className="text-white text-[28px] font-bold">{weekCount}</span>
                <span className="text-gray-450 text-sm">{t('SignedThisWeek')}</span>
            </div>
        </div>
    );
};

export default SigningSummary;