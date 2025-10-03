import { createApi } from '@reduxjs/toolkit/query/react';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

import { ERROR_MESSAGES, SUCCESS_MESSAGES } from 'utils/consts/messages';
import { customFetchBaseQueryErrorHandler, downloadCSV } from 'utils';
import { customFetchBaseQuery } from 'config/customFetchBaseQuery';
import { TASK_API, SERVICE_PREFIX } from 'store/endpoints';
import { TASK_STATUS } from 'utils/enum';

import {
    ITask,
    ISendReminder,
    IFormattedTask,
    IBulkCreateTask,
    IGetTasksResData,
    ISendReminderResData,
    IFillFieldsRequest,
    IFillFieldsResponseData,
    IDownloadFilledPdfRequest,
    ITaskByIdData,
} from 'store/tasks/tasksType';
import i18next from 'i18next';

export const tasksApi = createApi({
    reducerPath: 'api/tasks',
    tagTypes: ['CANCEL-TASK'],
    baseQuery: customFetchBaseQuery(),
    endpoints: (builder) => ({
        //QUERY
        getTasks: builder.query<IGetTasksResData<IFormattedTask>, IPaginationQuery & {
            status: TASK_STATUS | null,
            date: Date[] | null
        }>({
            query: (params) => {
                const searchParams = new URLSearchParams({
                    page: params.page.toString(),
                    limit: params.limit.toString(),
                    search: params.search,
                    ...(params.status && { status: params.status }),
                    ...(params.date && { from: new Date(params.date[0]).getTime().toString() }),
                    ...(params.date && { to: new Date(params.date[1]).getTime().toString() }),
                });

                return {
                    url: `${SERVICE_PREFIX.TASK}/${TASK_API.GET_MY_TASKS}?${searchParams}`,
                    method: 'GET',
                };
            },
            keepUnusedDataFor: 5,
            transformResponse: (response: IResponse<IGetTasksResData<ITask>>): IGetTasksResData<IFormattedTask> => ({
                pagination: response.data.pagination,
                tasks: response.data.tasks.map(task => ({
                    id: task.id,
                    isGroup: true,
                    name: task.fileName,
                    render: null,
                    initiallyExpanded: false,
                    children: task.tracks.map(track => ({
                        id: track.id,
                        action: '',
                        createdDate: task.createdAt ? format(new Date(task.createdAt), 'yyyy-MM-dd HH:mm:ss') : undefined,
                        taskId: task.id,
                        activity: track.activity.map((activity, index) => ({
                            step: activity.step,
                            label: activity.status,
                            isDone: index === 0 || !!activity.doneAt,
                            icon: activity.doneAt ? 'Done' : activity.icon,
                            time: activity.doneAt ? new Date(activity.doneAt).toLocaleString() : '',
                        })),
                        clientId: track.client.id,
                        client: track.client.name,
                        status: TASK_STATUS[track.status].toLowerCase(),
                        name: task?.fileName ?? 'Unknown.pdf',
                    })),
                })),
            }),
            providesTags: () => ['CANCEL-TASK']
        }),
        getTaskById: builder.query<ITaskByIdData, { taskId: string }>({
            query: ({taskId}) => ({
                url: `${SERVICE_PREFIX.TASK}/${taskId}`,
                method: 'GET',
            }),
            keepUnusedDataFor: 5,
            transformResponse: (response: IResponse<ITaskByIdData>): ITaskByIdData => {
                return response.data;
            },
        }),
        //MUTATION FOLDER
        sendReminder: builder.mutation<ISendReminderResData, ISendReminder>({
            query: (data) => ({
                url: `${SERVICE_PREFIX.TASK}/${TASK_API.SEND_REMINDER}`,
                method: 'POST',
                body: data,
            }),
            transformErrorResponse: (response: CustomFetchBaseQueryError): { message: string } => {
                //@ts-ignore
                toast.error(i18next.t(ERROR_MESSAGES.TASK_REMINDER_SEND));
                return customFetchBaseQueryErrorHandler(response);
            },
            transformResponse: (
                response: IResponse<ISendReminderResData>,
            ): ISendReminderResData => {
                //@ts-ignore
                toast.success(i18next.t(SUCCESS_MESSAGES.TASK_REMINDER_SEND));

                return response.data;
            },
        }),

        cancelTask: builder.mutation<ISendReminderResData, ISendReminder>({
            query: (data) => ({
                url: `${SERVICE_PREFIX.TASK}/${TASK_API.CANCEL_TASK}`,
                method: 'POST',
                body: data,
            }),
            transformErrorResponse: (response: CustomFetchBaseQueryError): { message: string } => {
                //@ts-ignore
                toast.error(i18next.t(ERROR_MESSAGES.DELETE_TASK));
                return customFetchBaseQueryErrorHandler(response);
            },
            transformResponse: (
                response: IResponse<ISendReminderResData>,
            ): ISendReminderResData => {
                //@ts-ignore
                toast.success(i18next.t(SUCCESS_MESSAGES.DELETE_TASK));

                return response.data;
            },
            invalidatesTags: () => ['CANCEL-TASK'],
        }),

        bulkCreateTask: builder.mutation<any, IBulkCreateTask>({
            query: ({ clients, jobId, templateId }) => {
                const headers = ['name', 'email', 'whatsApp'];

                const csvRows = [headers.join(',')];

                clients.forEach((client) => {
                    const row = [client.name, client.email, client.whatsApp]
                        .map((value) => `"${value}"`)
                        .join(',');
                    csvRows.push(row);
                });

                const csvContent = csvRows.join('\n');
                const csvFile = downloadCSV(csvContent, 'clients.csv');
                const formData = new FormData();
                formData.append('file', csvFile);
                formData.append('jobId', jobId);
                formData.append('templateId', templateId);

                return {
                    url: `${SERVICE_PREFIX.TASK}/${TASK_API.BULK_CREATE}`,
                    method: 'POST',
                    body: formData,
                    formData: true,
                    responseHandler: 'text',
                };
            },
        }),

        fillFields: builder.mutation<IFillFieldsResponseData, IFillFieldsRequest>({
            query: ({ taskId, clientId, fields }) => ({
                url: `${SERVICE_PREFIX.TASK}/${taskId}/${TASK_API.FILL_FIELDS}`,
                method: 'POST',
                body: { clientId, fields },
            }),
            transformErrorResponse: (response: CustomFetchBaseQueryError): { message: string } => {
                //@ts-ignore
                toast.error(i18next.t(ERROR_MESSAGES.FILL_FIELDS_FAILED));
                return customFetchBaseQueryErrorHandler(response);
            },
            transformResponse: (
                response: IResponse<IFillFieldsResponseData>,
            ): IFillFieldsResponseData => {
                //@ts-ignore
                toast.success(i18next.t(SUCCESS_MESSAGES.FIELDS_FILLED));

                return response.data;
            },
        }),

        downloadFilledPdf: builder.mutation<Blob, IDownloadFilledPdfRequest>({
            query: ({ taskId }) => ({
                url: `${SERVICE_PREFIX.TASK}/${taskId}/${TASK_API.FILLED_PDF}`,
                method: 'GET',
                responseHandler: (response) => response.blob(),
            }),
            transformErrorResponse: (response: CustomFetchBaseQueryError): { message: string } => {
                //@ts-ignore
                toast.error(i18next.t(ERROR_MESSAGES.DOWNLOAD_FILLED_PDF_FAILED));
                return customFetchBaseQueryErrorHandler(response);
            },
            transformResponse: (
                response: Blob,
            ): Blob => {
                //@ts-ignore
                toast.success(i18next.t(SUCCESS_MESSAGES.DOWNLOAD_FILLED_PDF));

                const url = window.URL.createObjectURL(response);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'filled-pdf.pdf';
                a.click();
                window.URL.revokeObjectURL(url);

                return response;
            },
        }),

    }),
});

export const {
    useGetTasksQuery,
    useGetTaskByIdQuery,
    useCancelTaskMutation,
    useSendReminderMutation,
    useBulkCreateTaskMutation,
    useFillFieldsMutation,
    useDownloadFilledPdfMutation,
} = tasksApi;
