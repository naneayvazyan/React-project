import React from 'react';
import Icon from './Icon';
import { generatePageNumbers } from 'utils/generatePageNumbers';

interface PaginationProps {
    totalPages: number;
    currentPage: number;
    onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ totalPages, currentPage, onPageChange }) => {
    const pages = generatePageNumbers(totalPages, currentPage);
    return (
        <div className='flex items-center justify-center gap-2 text-white'>
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className='px-2 text-lg disabled:opacity-50'
            >
                <Icon name='ArrowLeft' />
            </button>
            {pages.map((page, index) =>
                typeof page === 'number' ? (
                    <button
                        key={index}
                        onClick={() => onPageChange(page)}
                        className={`px-3 py-2 text-sm font-bolt rounded-lg  ${
                            currentPage === page
                                ? 'bg-neutral-925  border border-gray-900'
                                : 'hover:bg-gray-800'
                        }`}
                    >
                        {page}
                    </button>
                ) : (
                    <span key={index} className='px-2'>
                        {page}
                    </span>
                ),
            )}
            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className='px-2 text-lg disabled:opacity-50'
            >
                <Icon name='ArrowRight' />
            </button>
        </div>
    );
};

export default Pagination;
