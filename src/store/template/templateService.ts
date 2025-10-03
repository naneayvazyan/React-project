import { createAsyncThunk } from '@reduxjs/toolkit';
import { TASK_API, TEMPLATE_API } from '../endpoints';
import axiosApi from 'config/axiosApi';
import errorHandler from 'utils/errorHandler';
import { HEADERS } from 'utils/consts/headers';

const SERVICE_PREFIX = 'tasks';

const sendTemplate = createAsyncThunk(
    `${SERVICE_PREFIX}/${TASK_API.SEND}`,
    async (payload: FormData, thunkAPI) => {
        try {
            const { data } = await axiosApi.post(
                `${SERVICE_PREFIX}/${TASK_API.SEND}`,
                payload,
                HEADERS.FORMDATA,
            );
            return thunkAPI.fulfillWithValue(data);
        } catch (error) {
            return thunkAPI.rejectWithValue(errorHandler(error));
        }
    },
);

const getFolders = createAsyncThunk(
    `folders${TEMPLATE_API.GET}`,
    async (payload: string, thunkAPI) => {
        try {
            const { data } = await axiosApi.get(`folders${TEMPLATE_API.GET}?search=${payload}`);

            return thunkAPI.fulfillWithValue(data.data);
        } catch (error) {
            return thunkAPI.rejectWithValue(errorHandler(error));
        }
    },
);

export const getMyTasks = createAsyncThunk(
    `tasks/${TEMPLATE_API.GET_MY_TASKS}`,
    async (
        params: { page?: number; limit?: number; status?: string; search?: string } = {},
        thunkAPI,
    ) => {
        try {
            const queryObj = Object.entries(params || {})
                .filter(([_, value]) => value !== undefined)
                .reduce((acc, [key, value]) => {
                    acc[key] = String(value);
                    return acc;
                }, {} as Record<string, string>);
                 
            const query = new URLSearchParams(queryObj).toString();
            const { data } = await axiosApi.get(`tasks/${TEMPLATE_API.GET_MY_TASKS}?${query}`);

            return thunkAPI.fulfillWithValue(data.data);
        } catch (error) {
            return thunkAPI.rejectWithValue(errorHandler(error));
        }
    },
);

export const templateService = { sendTemplate, getFolders, getMyTasks };
