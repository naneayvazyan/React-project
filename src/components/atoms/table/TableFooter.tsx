import React from 'react';
import Select from '../Select';
import Pagination from '../Pagination';
import { ITableFooterProps } from 'types/tableTypes';
import { useTranslation } from 'react-i18next';

const TableFooter: React.FC<ITableFooterProps> = ({
    currentPage = 0,
    totalPages = 0,
    totalItems = 0,
    pageSize = 0,
    className = '',
    pageSizeOptions = [
        { label: '10', value: 10 },
        { label: '20', value: 20 },
        { label: '50', value: 50 },
    ],
    onPageChange,
    onPageSizeChange,
}) => {
    const startItem = (currentPage - 1) * pageSize + 1;
    const endItem = Math.min(startItem + pageSize - 1, totalItems);
    const { t } = useTranslation()
    return (
        <div className={`w-full px-[27px] py-[15px] rounded-b-md border border-t-0 text-white border-neutral-950 bg-gray-950 flex items-center justify-between max-md:flex-col max-md:gap-2 ${className}`}>
            <div className='text-sm'>
                {t('Showing')}: {startItem}–{endItem} {t('of')} {totalItems}
            </div>
            <div className='flex gap-10 max-sm:flex-col max-sm:gap-2'>
                {totalPages > 1 && <Pagination
                    totalPages={totalPages}
                    currentPage={currentPage}
                    onPageChange={(page) => onPageChange?.(page)}
                />}
                <div className='flex gap-[10px] items-center min-w-[210px] justify-end'>
                    <span>{t('LinesPerPage')}</span>
                    <Select
                        size='small'
                        title={String(pageSize)}
                        optionList={pageSizeOptions}
                        selectValue={(item) => onPageSizeChange?.(item.value)}
                        className='!w-20'
                    />
                </div>
            </div>
        </div>
    );
};

export default TableFooter;
