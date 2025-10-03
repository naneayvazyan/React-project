import axiosApi from 'config/axiosApi';
import errorHandler from 'utils/errorHandler';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { getTemplateFromAws } from 'utils/aws';
import { transformFieldsToBoxes } from 'utils/transformators/fields';
import toast from 'react-hot-toast';
import i18next from 'i18next';
import { ERROR_MESSAGES } from 'utils/consts/messages';

const SERVICE_PREFIX = 'pdf';

const getApprovalTemplate = createAsyncThunk(
    `${SERVICE_PREFIX}/get-templete`,
    async (payload: { taskId: string; clientId: string }, thunkAPI) => {
        try {
            const { taskId, clientId } = payload;

            const { data } = await axiosApi.get(
                `tasks/${taskId}/client/${clientId}/fill-info`,
            );
            data.data.selectedFile = await getTemplateFromAws(
                data.data.task.file.path,
                data.data.task.file.name,
            );
            data.data.boxState = transformFieldsToBoxes(data.data.fields);
            delete data.data.task;
            delete data.data.fields;

            return thunkAPI.fulfillWithValue(data.data);
        } catch (error: any) {
            //@ts-ignore
            toast.error(i18next.t(ERROR_MESSAGES.FIELDS_ALREADY_SIGNED));
            return thunkAPI.rejectWithValue(errorHandler(error));
        }
    },
);

export const getTemplateById = createAsyncThunk(
    `templates/:id`,
    async (templateId: string, thunkAPI) => {
        try {
            const { data } = await axiosApi.get(`templates/${templateId}`);
            const selectedFile = await getTemplateFromAws(data.data.file.path, data.data.file.name);
            const boxState = transformFieldsToBoxes(data.data.fields);
            return thunkAPI.fulfillWithValue({ selectedFile, boxState });
        } catch (error) {
            return thunkAPI.rejectWithValue(errorHandler(error));
        }
    },
);

export const pdfService = { getApprovalTemplate, getTemplateById };
