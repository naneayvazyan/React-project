import React from 'react';

interface ITableHeader {
    title?: React.ReactNode;
    search?: React.ReactNode;
    calendar?: React.ReactNode;
    actions?: React.ReactNode;
    select?: React.ReactNode;
    className?: string
}

const TableHeader: React.FC<ITableHeader> = ({
    calendar,
    search,
    select,
    actions,
    title,
    className = ''
}) => {
    return (
        <div className={`w-full px-[27px] py-[17px] rounded-t-md border border-t-0 text-white border-neutral-950 bg-gray-950 flex items-center justify-between flex-wrap gap-4 max-xs:px-[16px] max-xs:pb-[8px] max-xs:pt-[12px] ${className}`}>
            <div className="flex items-center gap-4 max-sm:flex-col max-sm:gap-2 max-xs:w-full">
                {title && <div className='w-full'>{title}</div>}
                {search && <div className='w-full'>{search}</div>}
            </div>
            <div className="flex items-center gap-4 max-sm:flex-col max-sm:gap-2 max-xs:w-full">
                {calendar && <div className='w-full'>{calendar}</div>}
                {select && <div className='w-full'>{select}</div>}
                {actions && <div className='w-full'>{actions}</div>}
            </div>
        </div>
    );
};

export default TableHeader;
