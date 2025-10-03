import React, { useRef, useState } from 'react';
import Calendar from 'react-calendar';
import Icon from '../atoms/Icon';
import { ICalendarProps, Value } from 'types/calendarTypes';
import { FORMATMONTH, FORMATMONTHYEAR, FORMATSHORTWEEKDAY } from 'utils/consts/calendar';
import { useTranslation } from 'react-i18next';

export const CustomCalendar: React.FC<ICalendarProps> = ({
    showDoubleView = false,
    range = false,
    className,
    placeholder,
    onChange,
    value,
    disabled = false,
    minDate
}) => {
    const [isCalendarOpen, setIsCalendarOpen] = useState<boolean>(false);
    const { t } = useTranslation()
    const [displayText, setDisplayText] = useState<string>(placeholder ?? t('SelectTime'));
    const ref = useRef<HTMLDivElement>(null);
    const formatDateValue = (value: Value): string => {
        const format = (date: Date | null): string => {
            if (!date) return '';
            const day = date.getDate();
            const suffix = ['th', 'st', 'nd', 'rd'];
            const v = day % 100;
            const s = suffix[(v - 20) % 10] || suffix[v] || suffix[0];

            const month = date.toLocaleString('en-US', { month: 'short' });
            const year = date.getFullYear();

            return `${month} ${day}${s}, ${year}`;
        };

        if (!value) return '';

        if (Array.isArray(value)) {
            const [start, end] = value;
            if (!start && !end) return '';
            if (start && end) return `${format(start)} - ${format(end)}`;
            return start ? format(start) : end ? format(end) : '';
        }

        return format(value);
    };

    const onChangeValue = (value: Value, event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        if (disabled) return;
        onChange(value, event);
        setDisplayText(formatDateValue(value));
        setIsCalendarOpen(false);
    };


    return (
        <div className={`relative min-w-[280px] ${className}`}>
            <div
                className={`
                    border rounded-xl flex justify-between px-2 py-[10px] max-xs:px-1 max-xs:py-[8px] 
                    ${disabled ? 'bg-gray-800 border-gray-700 cursor-not-allowed opacity-60' : 'bg-gray-950 border-neutral-950'}
                `}
            >
                <Icon name="Calendar" className="text-gray-450" />
                <span className="text-white">{displayText}</span>
                <Icon
                    name="ArrowDown"
                    className={`
                        transition duration-300 text-gray-450
                        ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}
                        ${isCalendarOpen ? 'rotate-180' : ''}
                    `}
                    onClick={() => !disabled && setIsCalendarOpen(!isCalendarOpen)}
                />
            </div>

            {isCalendarOpen && !disabled && (
                <div ref={ref}>
                    <Calendar
                        formatShortWeekday={FORMATSHORTWEEKDAY}
                        formatMonthYear={FORMATMONTHYEAR}
                        formatMonth={FORMATMONTH}
                        showDoubleView={showDoubleView}
                        selectRange={range}
                        onChange={onChangeValue}
                        value={value || new Date()}
                        locale="en"
                        className="absolute top-12"
                        minDate={minDate}
                    />
                </div>
            )}
        </div>
    );
};
