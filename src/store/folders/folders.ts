import { createApi } from '@reduxjs/toolkit/query/react';
import { format } from 'date-fns';

import { customFetchBaseQuery } from 'config/customFetchBaseQuery';
import { FOLDER_API, TEMPLATE_API } from 'store/endpoints';
import { customFetchBaseQueryErrorHandler } from 'utils';

import {
    IFolderITem,
    IGetFolders,
    ICreateFolder,
    IDeleteFolder,
    ITemplateITem,
    IEditTemplate,
    IDeleteTemplate,
    IGetFoldersTemplatesResData,
    IGetTemplatesWithFoldersResData,
    IGetTemplatesWithFoldersFormattedResData,
} from 'store/folders/folderType';

const SERVICE_PREFIX = 'folders';
const TEMPLATE_SERVICE_PREFIX = 'templates';

export const foldersApi = createApi({
    reducerPath: 'api/folders',
    tagTypes: ['CREATE', 'EDIT', 'DELETE', 'EDIT-TEMPLATE', 'DELETE-TEMPLATE'],
    baseQuery: customFetchBaseQuery(),
    endpoints: (builder) => ({
        //QUERY
        getFoldersFiles: builder.query<IGetFoldersTemplatesResData, IGetFolders>({
            query: (params) => {
                const searchParams = new URLSearchParams({
                    parentId: params.parentId,
                    search: params.search,
                });

                return {
                    url: `${SERVICE_PREFIX}/${FOLDER_API.GET_FOLDERS_FILES}?${searchParams}`,
                    method: 'GET',
                };
            },
            transformResponse: (response: IResponse<IGetFoldersTemplatesResData>): IGetFoldersTemplatesResData => {
                return response.data;
            },
            providesTags: () => ['CREATE', 'EDIT', 'DELETE', 'EDIT-TEMPLATE', 'DELETE-TEMPLATE'],
        }),

        getTemplatesWithFolders: builder.query<IGetTemplatesWithFoldersFormattedResData, IPaginationQuery>({
            query: (params) => {
                const searchParams = new URLSearchParams({
                    page: params.page.toString(),
                    limit: params.limit.toString(),
                    search: params.search,
                });

                return {
                    url: `${TEMPLATE_SERVICE_PREFIX}/${TEMPLATE_API.GET_TEMPLATES_FOLDERS}?${searchParams}`,
                    method: 'GET',
                };
            },
            keepUnusedDataFor: 5,
            transformResponse: (response: IResponse<IGetTemplatesWithFoldersResData>): IGetTemplatesWithFoldersFormattedResData => {
                return {
                    ...response.data,
                    result: response.data.result.map(item => ({
                        isGroup: true,
                        initiallyExpanded: true,
                        render: null,
                        name: item.name,
                        children: item.templates.map(template => ({
                            id: template.id,
                            name: template.name,
                            createdDate: template.createdAt ? `${format(new Date(template.createdAt), 'yyyy-MM-dd')}`: null
                        }))
                    }))
                };
            },
            providesTags: () => ['EDIT-TEMPLATE', 'DELETE-TEMPLATE'],
        }),

        //MUTATION FOLDER
        createFolder: builder.mutation<IResponse<IFolderITem>, ICreateFolder>({
            query: (data) => ({
                url: `${SERVICE_PREFIX}/${FOLDER_API.CREATE_FOLDER}`,
                method: 'POST',
                body: data,
            }),
            transformErrorResponse: (response: CustomFetchBaseQueryError): { message: string } => {
                return  customFetchBaseQueryErrorHandler(response)
            },
            invalidatesTags: () => ['CREATE'],
        }),

        editFolder: builder.mutation<IResponse<IFolderITem>, IDeleteFolder & { folderName: string }>({
            query: ({ folderId, folderName }) => {
                return {
                    url: `${SERVICE_PREFIX}/${FOLDER_API.EDIT_FOLDER}/${folderId}`,
                    method: 'PUT',
                    body: { name: folderName },
                };
            },
            transformErrorResponse: (response: CustomFetchBaseQueryError): { message: string } => {
                return  customFetchBaseQueryErrorHandler(response)
            },
            invalidatesTags: () => ['EDIT'],
        }),

        deleteFolder: builder.mutation<IResponse<IFolderITem>, IDeleteFolder>({
            query: ({ folderId }) => ({
                url: `${SERVICE_PREFIX}/${FOLDER_API.DELETE_FOLDER}/${folderId}`,
                method: 'DELETE',
            }),
            transformErrorResponse: (response: CustomFetchBaseQueryError): { message: string } => {
                return  customFetchBaseQueryErrorHandler(response)
            },
            invalidatesTags: () => ['DELETE'],
        }),

        //MUTATION File
        editTemplate: builder.mutation<IResponse<ITemplateITem>, IEditTemplate>({
            query: ({ templateId, templateName }) => {
                return {
                    url: `${TEMPLATE_SERVICE_PREFIX}/${TEMPLATE_API.EDIT_TEMPLATE}/${templateId}`,
                    method: 'PUT',
                    body: { name: templateName },
                };
            },
            transformErrorResponse: (response: CustomFetchBaseQueryError): { message: string } => {
                return  customFetchBaseQueryErrorHandler(response)
            },
            invalidatesTags: () => ['EDIT-TEMPLATE'],
        }),

        deleteTemplate: builder.mutation<IResponse<IDeleteTemplate>, Omit<IEditTemplate, 'templateName'>>({
            query: ({ templateId }) => {
                return {
                    url: `${TEMPLATE_SERVICE_PREFIX}/${TEMPLATE_API.DELETE_TEMPLATE}/${templateId}`,
                    method: 'DELETE',
                };
            },
            transformErrorResponse: (response: CustomFetchBaseQueryError): { message: string } => {
                return  customFetchBaseQueryErrorHandler(response)
            },
            invalidatesTags: () => ['DELETE-TEMPLATE'],
        }),
    }),
});

export const {
    useEditFolderMutation,
    useEditTemplateMutation,
    useGetFoldersFilesQuery,
    useDeleteFolderMutation,
    useCreateFolderMutation,
    useDeleteTemplateMutation,
    useGetTemplatesWithFoldersQuery,
} = foldersApi;