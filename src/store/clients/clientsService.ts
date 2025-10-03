import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosApi from 'config/axiosApi';
import { CLIENT_API } from 'store/endpoints';

const baseUrl = process.env.REACT_APP_BE_BASE_URL;
const SERVICE_PREFIX = 'clients';

export const downloadCsvTemplate = createAsyncThunk('clients/download', async () => {
    const response = await axiosApi.get(`${baseUrl}/${SERVICE_PREFIX}${CLIENT_API.DOWNLOAD_TEMPLATE}`, {
        responseType: 'blob',
        headers: {
            'Accept': 'text/csv'
        }
    });

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'clients-template.csv');
    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
});


export const clientsService = { downloadCsvTemplate };