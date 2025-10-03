export const downloadCSV = (csvContent: string, fileName: string): File => {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    return new File([blob], fileName, { type: 'text/csv' });
};