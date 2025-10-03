import Papa from 'papaparse';

import { isEmpty } from 'utils/arrayChecks';

import { IClientTableData } from 'types/clients';

export const parseCSVFile = (file: File, supportedHeaders?: string[]): Promise<Record<string, string>[]> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (event: ProgressEvent<FileReader>) => {
            const text = event.target?.result as string;
            if (!text) {
                reject(new Error('Empty file'));
                return;
            }

            const lines = text.trim().split('\n');
            const headers = lines[0].split(',').map(h => h.trim());

            if(supportedHeaders && !isEmpty(supportedHeaders)) {
                supportedHeaders.forEach(header => {
                    if(!headers.includes(header)) {
                        reject(new Error(`Header ${header} is not supported`));
                    }
                })
            }

            const data: Record<string, string>[] = lines.slice(1).map(line => {
                const values = line.split(',').map(v => v.trim());
                const row: Record<string, string> = {};
                headers.forEach((header, index) => {
                    row[header] = values[index] || '';
                });
                return row;
            });

            resolve(data);
        };

        reader.onerror = () => {
            reject(reader.error);
        };

        reader.readAsText(file);
    });
};


export const transformRawContacts = (
    rawData: Record<string, string>[],
): IClientTableData[] => {
    return rawData.map(contact => ({
        id: Math.random().toString(36).slice(2, 11),
        name: contact['name'] || '',
        email: contact['email'] || '',
        whatsApp: contact['whatsApp'] || '',
        actions: '',
    }));
};

export const handleCSVImportResults = (csvData: string) => {
    let parsedData;

    Papa.parse(csvData, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
            parsedData = results.data.filter((row: any) =>
                Object.values(row).some(value =>
                    value !== undefined &&
                    value !== null &&
                    value.toString().trim() !== '',
                ),
            );
        },
        transform: (value) => {
            if (value === 'false') return false;
            if (value === 'true') return true;
            return value;
        },
    });

    return parsedData;
};

export const convertToCSV = (data: any[]): string => {
    if (data.length === 0) return '';

    // Get headers from the first object's keys
    const headers = Object.keys(data[0]);

    // Create CSV header row
    const csvRows = [headers.join(',')];

    // Add data rows
    for (const row of data) {
        const values = headers.map(header => {
            const val = row[header];
            // Handle values that contain commas or quotes
            const escaped = String(val).replace(/"/g, '""');
            return `${escaped}`;
        });
        csvRows.push(values.join(','));
    }

    return csvRows.join('\n');
};

export const downloadCSV = (data: any[], filename: string = 'download.csv') => {
    const csvString = convertToCSV(data);

    // Create a Blob containing the CSV data
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });

    // Create a temporary link element
    const link = document.createElement('a');

    // Create a URL for the blob
    const url = window.URL.createObjectURL(blob);

    // Set link properties
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';

    // Add to document, click and remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

