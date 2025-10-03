export const WEEKDAYS: string[] = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
export const MONTHS: string[] = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
];

export const FORMATSHORTWEEKDAY = (_locale: string | undefined, date: Date) =>
    WEEKDAYS[date.getDay()];

export const FORMATMONTH = (_locale: string | undefined, date: Date) =>
    MONTHS[date.getMonth()];
export const FORMATMONTHYEAR = (_locale: string | undefined, date: Date) =>
    `${MONTHS[date.getMonth()]} ${date.getFullYear()}`;