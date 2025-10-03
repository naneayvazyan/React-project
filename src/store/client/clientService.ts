import { createAsyncThunk } from '@reduxjs/toolkit';
import errorHandler from '../../utils/errorHandler';
import axiosApi from '../../config/axiosApi';
import { CLIENT_API } from '../endpoints';
import { EConfigType } from '@/types/pdf';

const SERVICE_PREFIX = 'clients';

const searchClients = createAsyncThunk(
    `${SERVICE_PREFIX}/${CLIENT_API.SEARCH}`,
    async (payload: {type:EConfigType, value: string}, thunkAPI) => {
        try {
            const {data} = await axiosApi.get(`${SERVICE_PREFIX}/${CLIENT_API.SEARCH}?type=${payload.type}&value=${payload.value}`)
            return thunkAPI.fulfillWithValue(data.data.data);
        } catch (error) {
            return thunkAPI.rejectWithValue(errorHandler(error));
        }
    },
);

export const clientService = { searchClients };
