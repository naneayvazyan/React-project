import { createApi } from '@reduxjs/toolkit/query/react';

import { customFetchBaseQueryErrorHandler, downloadCSV } from 'utils';
import { customFetchBaseQuery } from 'config/customFetchBaseQuery';
import { CLIENT_API } from 'store/endpoints';

import { IClientItem, ICreateClient, IGetClients, IGetClientsResData } from 'types';
import { IExportClientsCSV } from 'types/clients';

const SERVICE_PREFIX = 'clients';

export const clientsApi = createApi({
    reducerPath: 'api/clients',
    tagTypes: ['CREATE', 'EDIT', 'DELETE'],
    baseQuery: customFetchBaseQuery(),
    endpoints: (builder) => ({
        //QUERY
        getClients: builder.query<IGetClientsResData, IGetClients>({
            query: (params) => {
                const searchParams = new URLSearchParams({
                    page: params.page.toString(),
                    limit: params.limit.toString(),
                    search: params.search,
                });

                return {
                    url: `${SERVICE_PREFIX}?${searchParams.toString()}`,
                    method: 'GET',
                };
            },
            transformResponse: (response: IResponse<IGetClientsResData>): IGetClientsResData => {
                return response.data;
            },
            providesTags: () => ['CREATE', 'EDIT', 'DELETE'],
        }),

        //MUTATION
        createClient: builder.mutation<IResponse<IClientItem>, ICreateClient>({
            query: (data) => {
                return {
                    url: `${SERVICE_PREFIX}/${CLIENT_API.CREATE_CLIENT}`,
                    method: 'POST',
                    body: {
                        name: data.name,
                        ...(data.email && { email: data.email }),
                        ...(data.whatsApp && { whatsApp: data.whatsApp })
                    },
                }
            },
            transformErrorResponse: (response: CustomFetchBaseQueryError): { message: string } => {
                return customFetchBaseQueryErrorHandler(response)
            },
            invalidatesTags: () => ['CREATE'],
        }),

        editClient: builder.mutation<IResponse<IClientItem>, ICreateClient & { clientId: string }>({
            query: (data) => {
                const { clientId, ...rest } = data;

                return {
                    url: `${SERVICE_PREFIX}/${CLIENT_API.EDIT_CLIENT}/${clientId}`,
                    method: 'PUT',
                    body: rest,
                };
            },
            transformErrorResponse: (response: CustomFetchBaseQueryError): { message: string } => {
                return customFetchBaseQueryErrorHandler(response)
            },
            invalidatesTags: () => ['EDIT'],
        }),

        deleteClient: builder.mutation<IResponse<IClientItem>, { clientId: string }>({
            query: (data) => ({
                url: `${SERVICE_PREFIX}/${CLIENT_API.DELETE_CLIENT}/${data.clientId}`,
                method: 'DELETE',
            }),
            transformErrorResponse: (response: CustomFetchBaseQueryError): { message: string } => {
                return customFetchBaseQueryErrorHandler(response)
            },
            invalidatesTags: () => ['DELETE'],
        }),

        exportClientsCSV: builder.mutation<any, IExportClientsCSV>({
            query: ({ clients, jobId }) => {
                const headers = ['name', 'email', 'whatsApp'];

                const csvRows = [headers.join(',')];

                clients.forEach(client => {
                    const row = [
                        client.name,
                        client.email,
                        client.whatsApp
                    ].map(value => `"${value}"`).join(',');
                    csvRows.push(row);
                });

                const csvContent = csvRows.join('\n');
                const csvFile = downloadCSV(csvContent, 'clients.csv');
                const formData = new FormData();
                formData.append('file', csvFile);
                formData.append('jobId', jobId);

                return {
                    url: `${SERVICE_PREFIX}/${CLIENT_API.CREATE_BATCH_CLIENTS}`,
                    method: 'POST',
                    body: formData,
                    formData: true,
                    responseHandler: 'text'
                };
            },
            invalidatesTags: () => ['CREATE'],
        }),

    }),
});

export const {
    useGetClientsQuery,
    useEditClientMutation,
    useCreateClientMutation,
    useDeleteClientMutation,
    useExportClientsCSVMutation,
} = clientsApi;