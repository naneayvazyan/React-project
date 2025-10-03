import React from 'react';
import TableHeader from '../atoms/table/TableHeader';
import TableBody from '../atoms/table/TableBody';
import TableFooter from '../atoms/table/TableFooter';
import {
    IColumn,
    IPageSizeOption,
    TTableRow,
} from 'types/tableTypes';

interface TableProps<T> {
    data: TTableRow<T>[];
    columns: IColumn<T>[];
    pageSize?: number;
    totalPages?: number;
    totalItems?: number;
    currentPage?: number;

    isReset?: boolean;
    hasHeader?: boolean;
    hasFooter?: boolean;
    isLoading?: boolean

    headerTitle?: React.ReactNode;
    headerSelect?: React.ReactNode;
    headerSearch?: React.ReactNode;
    headerActions?: React.ReactNode;
    headerCalendar?: React.ReactNode;

    enableCheckbox?: boolean
    tableClassName?: string;
    tableBodyClassName?: string;
    tableHeaderClassName?: string;
    tableFooterClassName?: string;
    noDataMessages?: {
        textOne: string,
        textTwo: string,
    }

    pageSizeOptions?: IPageSizeOption[];

    onPageChange?: (page: number) => void;
    onPageSizeChange?: (value: number) => void;
    onRowClick?: (row: T, rowIndex: number) => void;
    onSelectionChange?: (selected: T[]) => void;
}

const DEFAULT_PAGE_SIZE_OPTIONS: IPageSizeOption[] = [
    { label: '10', value: 10 },
    { label: '20', value: 20 },
    { label: '50', value: 50 },
];

const Table = <T extends object>({

    data,
    columns,
    pageSize,
    isReset,
    totalPages,
    totalItems,
    currentPage,
    isLoading,

    hasHeader = false,
    hasFooter = false,
    enableCheckbox = false,
    headerTitle,
    headerSelect,
    headerSearch,
    headerActions,
    headerCalendar,
    noDataMessages,

    tableClassName = '',
    tableBodyClassName = '',
    tableHeaderClassName = '',
    tableFooterClassName = '',

    pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,

    onRowClick,
    onPageChange,
    onPageSizeChange,
    onSelectionChange,
}: TableProps<T>) => {
    return (
        <div className={`${tableClassName}`}>
            {hasHeader && (
                <TableHeader
                    title={headerTitle}
                    select={headerSelect}
                    search={headerSearch}
                    actions={headerActions}
                    calendar={headerCalendar}
                    className={tableHeaderClassName}
                />
            )}

            <TableBody<T>
                data={data}
                isReset={isReset}
                columns={columns}
                isLoading={isLoading}
                onRowClick={onRowClick}
                className={tableBodyClassName}
                noDataMessages={noDataMessages}
                enableCheckbox={enableCheckbox}
                onSelectionChange={onSelectionChange} 
            />

            {hasFooter && (
                <TableFooter
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalItems={totalItems}
                    pageSize={pageSize}
                    pageSizeOptions={pageSizeOptions}
                    className={tableFooterClassName}
                    onPageChange={onPageChange}
                    onPageSizeChange={onPageSizeChange}
                />
            )}
        </div>
    );
};

export default Table;
