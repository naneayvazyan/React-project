import { format } from 'date-fns';

export const formatDateToCustomString = (isoDate?: string | null): string => {
    if (!isoDate) return '';

    try {
        const date = new Date(isoDate);
        if (isNaN(date.getTime())) return '';
        return format(date, 'dd-MM-yyyy hh:mm a');
    } catch (error) {
        console.error('Invalid date:', error);
        return '';
    }
};