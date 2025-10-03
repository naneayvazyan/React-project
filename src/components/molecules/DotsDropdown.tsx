import React, { useRef, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { useOutsideClick } from 'hooks/useOutSideClick';
import Icon from 'components/atoms/Icon';

import { IconName } from 'assets/icons';

export interface IDropdownItem {
    label: string;
    icon: IconName;
    onClick: (row: any) => void;
    disabled?: boolean
}

interface IDotsDropdownProps {
    items: IDropdownItem[];
    className?: string;
    value?: any;
    row?: any;
}

const DotsDropdown: React.FC<IDotsDropdownProps> = ({ items, className = '', row }) => {
    const [open, setOpen] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const buttonRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>({} as HTMLDivElement);
    const { t } = useTranslation();

    useOutsideClick(menuRef, () => {
        setOpen(false);
    });

    const onClickDots = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        e.stopPropagation();
        if (buttonRef.current) {
            const triggerRect = buttonRef.current.getBoundingClientRect();
            setOpen(true);
            const isRTL = document?.documentElement?.dir === 'rtl';
            requestAnimationFrame(() => {
                const dropdownWidth = menuRef?.current?.offsetWidth || 0;

                setPosition({
                    top: triggerRect.top + 40,
                    left: isRTL
                        ? triggerRect.left
                        : triggerRect.right - dropdownWidth,
                });
            });
        } else {
            setOpen(!open);
        }
    };

    useEffect(() => {
        const handleScroll = () => {
            setOpen(false);
        };
        if (open) {
            window.addEventListener('scroll', handleScroll, true);
        }
        return () => {
            window.removeEventListener('scroll', handleScroll, true);
        };
    }, [open]);

    return (
        <div className='relative inline-block text-left z-5' ref={menuRef}>
            <div
                onClick={onClickDots}
                className='py-1 rounded-xl w-[32px] h-[33px] border border-neutral-925 flex items-center justify-center'
                ref={buttonRef}
            >
                <Icon name='DotsVertical' className='text-gray-450 max-xs:!w-5 max-xs:!h-5' />
            </div>

            {open && (
                <div
                    ref={menuRef}
                    style={{
                        position: 'fixed',
                        top: position.top,
                        left: position.left,
                        zIndex: 50,
                    }}
                    className={`w-max bg-neutral-925 text-white rounded-xl flex flex-col gap-[2px] py-3 px-2 ${className} rtl:right-auto rtl:left-auto max-xs:!py-2 max-xs:!px-1`}
                >
                    {items.map((item, index) => (
                        <button
                            disabled={item.disabled}
                            key={index}
                            onClick={(e) => {
                                e.stopPropagation();
                                item.onClick(row);
                                setOpen(false);
                            }}
                            className='flex items-center justify-start gap-[10px] w-full rtl:flex-row-reverse hover:bg-neutral-850 rounded-lg py-1 px-2 disabled:opacity-50'
                        >
                            <Icon name={item.icon} className='text-white max-xs:!w-5 max-xs:!h-5' />
                            <span className='text-sm'>{t(item.label)}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default DotsDropdown;
