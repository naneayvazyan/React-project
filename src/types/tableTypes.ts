
import React from 'react';

export type IColumn<T> = {
    key: keyof T;
    title: string;
    className?: string;
    render?: (value: any, row: T, rowIndex: number) => React.ReactNode;
    isShow?: boolean;
};

export interface IGroupRow<T> {
    isGroup: true;
    initiallyExpanded?: boolean;
    children: T[];
    render?: () => React.ReactNode;
}

export type TTableRow<T> = T | (Partial<T> & IGroupRow<T>);

export interface ITableProps<T> {
    data: TTableRow<T>[];
    columns: IColumn<T>[];
    onRowClick?: (row: T, rowIndex: number) => void;
    className?: string;
    enableCheckbox?: boolean
    onSelectionChange?: (selected: T[]) => void;
    maxHeight?:number
    isReset?:boolean
    isLoading?: boolean;
    noDataMessages?: {
        textOne: string
        textTwo: string
    };
}

export interface IPageSizeOption {
    label: string;
    value: number;
}

export interface ITableFooterProps {
    currentPage?: number;
    totalPages?: number;
    totalItems?: number;
    pageSize?: number;
    className?: string;
    pageSizeOptions?: IPageSizeOption[];
    onPageChange?: (page: number) => void;
    onPageSizeChange?: (value: number) => void;
}
