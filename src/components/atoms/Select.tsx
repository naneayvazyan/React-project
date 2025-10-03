import React, { useEffect, useRef, useState } from 'react';
import { useOutsideClick } from 'hooks/useOutSideClick';
import Icon from './Icon';
import { SELECT_MESSAGES } from 'utils/consts/messages';
import { IconName } from 'assets/icons';
import { useTranslation } from 'react-i18next';

export interface IOption {
    label: string;
    value: any;
}
interface ISelectProps {
    selectValue: (elem: IOption) => void;
    optionList: IOption[];
    size: 'small' | 'big';
    className?: string;
    label?: string;
    disabled?: boolean;
    title?: string;
    defaultValue?: IOption;
    searchable?: boolean;
    emptyMessage?: string
    leftIcon?: IconName
    searchValue?: string,
    setSearchValue?: React.Dispatch<React.SetStateAction<string>>
}

const Select: React.FC<ISelectProps> = ({
    className = '',
    defaultValue,
    emptyMessage,
    selectValue,
    optionList,
    disabled,
    label = '',
    leftIcon,
    title='',
    size,
    searchable = false,
    searchValue='',
    setSearchValue
}) => {
    const { t } = useTranslation();
    const [titleValue, setTitleValue] = useState<string>(defaultValue?.label ?? title);
    const [open, setOpen] = useState<boolean>(false);
    const [filteredOptions, setFilteredOptions] = useState<IOption[]>(optionList);
    const [top, setTop] = useState<boolean>(false);

    const ref = useRef<HTMLDivElement>({} as HTMLDivElement);
    const customRef = useRef<HTMLDivElement>({} as HTMLDivElement);

    const height = optionList.length > 6 ? 212 : optionList.length * 33 + 12;

    useOutsideClick(ref, () => {
        setOpen(false);
        if (!searchable) return;
        setFilteredOptions(optionList);
    });

    const getPosition = () => {
        const rect = customRef.current!.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const spaceBelow = viewportHeight - rect.bottom;
        const spaceAbove = rect.top;
        
        // If there's not enough space below (less than height + 20px margin) and more space above
        setTop(spaceBelow < (height + 20) && spaceAbove > spaceBelow);
    };

    const changeValue = (elem: IOption) => {
        selectValue(elem);
        setTitleValue(elem.label);
        setOpen(false);
        setSearchValue && setSearchValue(elem.label);
    };

    useEffect(() => {
        if (!optionList.some((elem) => elem.label === titleValue)) {
            setTitleValue(title);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [optionList, title]);

    useEffect(() => {
        if (defaultValue) {
            setTitleValue(defaultValue.label);
            setSearchValue && setSearchValue(defaultValue.label);
        } else {
            setTitleValue(title);
            setSearchValue && setSearchValue('');
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [defaultValue, title]);

    useEffect(() => {
        if (searchable) {
            const filtered = optionList.filter((option) =>
                option.label?.toLowerCase().includes(searchValue!.toLowerCase()),
            );
            setFilteredOptions(filtered);
        }
    }, [searchValue, searchable, optionList]);

    return (
        <div className={`w-full min-w-[100px] flex flex-col gap-2 relative ${className}`} ref={ref}>
            {label && (
                <label
                    className={`text-lg !font-normal ${disabled ? 'text-gray-400' : 'text-white'
                        }`}
                >
                    {label}
                </label>
            )}

            <div
                ref={customRef}
                className={`w-full border-[1.5px] rounded-[10px] flex items-center justify-between cursor-pointer transition bg-gray-950 gap-[10px]
                    ${disabled
                        ? 'bg-gray-100 !cursor-not-allowed opacity-60 border-gray-700'
                        : 'border-neutral-925'
                    } 
                    ${size === 'small' ? 'py-1 px-4' : 'py-[10px] px-2 max-xs:py-2 max-xs:px-1.5'}`}
                onClick={() => {
                    if (!searchable) {
                        getPosition();
                        if (!disabled) setOpen(!open);
                    }
                }}
            >
                {
                    leftIcon &&
                    <Icon name={leftIcon} size='20' className='text-gray-450' />
                }
                {searchable ? (
                    <input
                        type='text'
                        value={searchValue}
                        onChange={(e) => setSearchValue && setSearchValue(e.target.value)}
                        onFocus={() => {
                            if (!disabled) {
                                getPosition();
                                setOpen(true);
                            }
                        }}
                        placeholder={title}
                        className={`bg-transparent outline-none text-sm font-medium w-full placeholder:text-gray-450
                            ${disabled ? 'text-gray-400' : 'text-white'}`}
                        disabled={disabled}
                    />
                ) : (
                    <>
                        <p
                            className={`text-sm font-medium ${disabled ? 'text-gray-400' : 'text-white'
                                }`}
                        >
                            {titleValue}
                        </p>
                        <Icon
                            name='ArrowDown'
                            className={`transition duration-300 text-gray-450 ${disabled ? 'text-gray-400' : ''
                                } ${open ? 'rotate-180' : ''}`}
                        />
                    </>
                )}
            </div>

            {open && (
                <div
                    className={`absolute z-[15000] bg-gray-950 shadow-sm w-full border-[1px] px-4 py-2 border-neutral-925 rounded-xl overflow-y-auto max-h-[200px]
                        ${top 
                            ? 'bottom-full mb-2'
                            : size === 'small'
                                ? label
                                    ? 'top-[63px]'
                                    : 'top-[37px]'
                                : label
                                    ? 'top-[76px]'
                                    : 'top-[50px]'
                        }`}
                >
                    {(searchable ? filteredOptions : optionList).map((elem, index) => (
                        <div
                            key={index}
                            className='h-[33px] pl-3 flex items-center cursor-pointer border-b-[1px] border-neutral-925 last:border-b-0'
                            onClick={() => changeValue(elem)}
                        >
                            <p className='text-xs font-semibold text-white'>{elem.label}</p>
                        </div>
                    ))}

                    {(searchable ? filteredOptions.length === 0 : optionList.length === 0) && (
                        <p className='text-xs text-gray-400 py-[30px] px-3 w-full text-center'>
                            {emptyMessage || t(SELECT_MESSAGES.EMPTY)}
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};

export default Select;
