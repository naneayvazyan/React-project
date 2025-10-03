import React, { useState, useEffect } from 'react';
import Icon from '../Icon';
import CheckButton from '../CheckButton';
import { IGroupRow, ITableProps } from 'types/tableTypes';
import { useTranslation } from 'react-i18next';

const TableBody = <T extends object>({
    data,
    columns,
    onRowClick,
    enableCheckbox = false,
    onSelectionChange,
    className = '',
    isReset,
    isLoading,
    noDataMessages
}: ITableProps<T>) => {
    const [expanded, setExpanded] = useState<Record<number, boolean>>({});
    const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
    const { t } = useTranslation();

    const visibleColumns = columns.filter((col) => col.isShow !== false);
    const totalColumns = visibleColumns.length + (enableCheckbox ? 1 : 0);

    const isAllSelected = selectedRows.size === data.length && data.length > 0;

    useEffect(() => {
        if(isReset) setSelectedRows(new Set());
    }, [isReset]);

    const toggleExpand = (index: number) => {
        setExpanded((prev) => ({ ...prev, [index]: !prev[index] }));
    };

    const handleCheckboxChange = (checked: boolean, index: number) => {
        const updated = new Set(selectedRows);
        checked ? updated.add(index) : updated.delete(index);
        setSelectedRows(updated);
    };

    const handleSelectAll = (checked: boolean) => {
        const updated = checked ? new Set<number>(data.map((_, i) => i)) : new Set<number>();
        setSelectedRows(updated);
    };

    useEffect(() => {
        const initialExpandedState: Record<number, boolean> = {};
        data.forEach((row, index) => {
            if ((row as IGroupRow<T>).isGroup && (row as IGroupRow<T>).initiallyExpanded) {
                initialExpandedState[index] = true;
            }
        });
        setExpanded(initialExpandedState);
    }, [data]);

    useEffect(() => {
        if (onSelectionChange) {
            const selected = Array.from(selectedRows).map((i) => data[i] as T);
            onSelectionChange(selected);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedRows]);

    const renderSkeletonRow = (index:number) => (
        <tr className="animate-pulse border-b border-neutral-950" key={index}>
            {enableCheckbox && (
                <td className="px-[27px] py-[20px] max-md:px-[17px] max-md:py-[8px] max-xs:px-[8px] max-xs:py-[4px] max-xl:px-[22px] max-xl:py-[12px] !w-[70px] max-md:!w-[50px]">
                    <div className="h-5 w-5 bg-neutral-800 rounded" />
                </td>
            )}
            {visibleColumns.map((_, index) => (
                <td
                    key={index}
                    className="px-[27px] py-[20px] max-md:px-[17px] max-md:py-[8px] max-xs:px-[8px] max-xs:py-[4px] max-xl:px-[22px] max-xl:py-[12px]"
                >
                    <div className="h-4 bg-neutral-800 rounded w-3/4" />
                </td>
            ))}
        </tr>
    );

    const renderEmptyState = () => (
        <tr>
            <td colSpan={totalColumns} className="text-center py-40">
                <div className="flex flex-col items-center justify-center text-gray-450">
                    <div className="bg-[#1A1A1A] px-[10px] py-[7px] pb-[2px] rounded-[15px] mb-[25px]">
                        <Icon name="FileThree" className="w-12 h-12 mb-2" />
                    </div>
                    {noDataMessages ? (
                        <>
                            <p className="text-[18px] font-bold text-white mb-[10px]">{noDataMessages.textOne}</p>
                            <span>{noDataMessages.textTwo}</span>
                        </>
                    ) : (
                        <span>no Data available</span>
                    )}
                </div>
            </td>
        </tr>
    );

    return (
        <div
            className={`w-full overflow-x-auto border border-neutral-950 bg-gray-950 ${className}`}
        >
            <div className='inline-block w-full h-full'>
                <div className='overflow-y-auto custom-scroll h-[calc(100%-6px)]'>
                    <table className='table-fixed text-sm text-white w-full h-full'>
                        <thead className='bg-gray-950 sticky -top-[2px] z-1 h-[48px] z-[6] max-xs:h-[30px]'>
                            <tr className='uppercase text-gray-450 text-sm font-bold border-b border-neutral-800 w-full '>
                                {enableCheckbox && (
                                    <th className='truncate px-[27px] py-[15px] max-md:px-[17px] max-md:py-[8px] max-xs:px-[8px] max-xs:py-[4px] max-xl:px-[22px] max-xl:py-[12px] !w-[70px] max-xl:!w-[50px]'>
                                        <CheckButton
                                            checked={isAllSelected}
                                            onChange={handleSelectAll}
                                        />
                                    </th>
                                )}
                                {visibleColumns.map((col) => (
                                    <th
                                        key={String(col.key)}
                                        className={`truncate px-[27px] py-[15px] max-md:px-[17px] max-md:py-[8px] max-xs:px-[8px] max-xs:py-[4px] max-xl:px-[22px] max-xl:py-[12px] text-start ${col.className || ''
                                            }`}
                                    >
                                        {t(col.title)}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                        {isLoading ? (
                            Array.from({ length: 10 }).map((_, index) => renderSkeletonRow(index))
                        ) : data.length === 0 ? (
                            renderEmptyState()
                        ) : (
                            data.map((row, rowIndex) => {
                                    const isGroup = (row as IGroupRow<T>).isGroup;
                                    const children = (row as IGroupRow<T>).children || [];

                                    if (isGroup) {
                                        const isExpanded = expanded[rowIndex];
                                        return (
                                            <React.Fragment key={rowIndex}>
                                                <tr
                                                    onClick={() => toggleExpand(rowIndex)}
                                                    className='hover:bg-neutral-900/40 cursor-pointer bg-zinc-900 border-b border-neutral-950'
                                                >
                                                    <td colSpan={totalColumns} className='truncate px-[27px] py-[15px] max-md:px-[17px] max-md:py-[8px] max-xs:px-[8px] max-xs:py-[4px] max-xl:px-[22px] max-xl:py-[12px]'>
                                                        <div className='flex justify-between items-center'>
                                                            <div className='text-white font-medium w-[100%]'>
                                                                {(row as IGroupRow<T>).render?.() || ''}
                                                            </div>
                                                            <Icon
                                                                name='ArrowDown'
                                                                className={`transition duration-300 text-gray-450 ${isExpanded ? 'rotate-180' : ''}`}
                                                            />
                                                        </div>
                                                    </td>
                                                </tr>
                                                {isExpanded &&
                                                    children.map((child, childIndex) => (
                                                        <tr
                                                            key={`${rowIndex}-${childIndex}`}
                                                            className='border-b border-neutral-950 hover:bg-neutral-900/30 cursor-pointer'
                                                            onClick={() => onRowClick?.(child, childIndex)}
                                                        >
                                                            {enableCheckbox && (
                                                                <td className='truncate px-[27px] py-[15px] max-md:px-[17px] max-md:py-[8px] max-xs:px-[8px] max-xs:py-[4px] max-xl:px-[22px] max-xl:py-[12px] !w-[70px] max-xl:!w-[50px]'>
                                                                    <CheckButton
                                                                        checked={selectedRows.has(rowIndex)}
                                                                        onChange={(checked) =>
                                                                            handleCheckboxChange(checked, rowIndex)
                                                                        }
                                                                    />
                                                                </td>
                                                            )}
                                                            {visibleColumns.map((col) => (
                                                                <td
                                                                    key={String(col.key)}
                                                                    className={`px-[27px] py-[15px] max-md:px-[17px] max-md:py-[8px] max-xs:px-[8px] max-xs:py-[4px] max-xl:px-[22px] max-xl:py-[12px] ${col.className || ''}`}
                                                                >
                                                                    {col.render
                                                                        ? col.render(child[col.key], child, childIndex)
                                                                        : (child[col.key] as any)}
                                                                </td>
                                                            ))}
                                                        </tr>
                                                    ))}
                                            </React.Fragment>
                                        );
                                    }

                                    return (
                                        <tr
                                            key={rowIndex}
                                            className='border-b border-neutral-950 hover:bg-neutral-900/50 cursor-pointer'
                                            onClick={() => onRowClick?.(row as T, rowIndex)}
                                        >
                                            {enableCheckbox && (
                                                <td className='truncate px-[27px] py-[15px] max-md:px-[17px] max-md:py-[8px] max-xs:px-[8px] max-xs:py-[4px] max-xl:px-[22px] max-xl:py-[12px] !w-[70px] max-xl:!w-[50px]'>
                                                    <CheckButton
                                                        checked={selectedRows.has(rowIndex)}
                                                        onChange={(checked) => handleCheckboxChange(checked, rowIndex)}
                                                    />
                                                </td>
                                            )}
                                            {visibleColumns.map((col) => (
                                                <td
                                                    key={String(col.key)}
                                                    className={`truncate px-[27px] py-[15px] max-md:px-[17px] max-md:py-[8px] max-xs:px-[8px] max-xs:py-[4px] max-xl:px-[22px] max-xl:py-[12px] ${col.className || ''}`}
                                                >
                                                    {col.render
                                                        ? col.render(row[col.key], row as T, rowIndex)
                                                        : (row[col.key] as any)}
                                                </td>
                                            ))}
                                        </tr>
                                    );
                                })
                        )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default TableBody;
