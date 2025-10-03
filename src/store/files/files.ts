import { createApi } from '@reduxjs/toolkit/query/react';

import { IGetFiles, IGetFilesResData } from 'store/files/filesType';
import { customFetchBaseQuery } from 'config/customFetchBaseQuery';

const SERVICE_PREFIX = 'files';

export const filesApi = createApi({
    reducerPath: 'api/files',
    baseQuery: customFetchBaseQuery(),
    endpoints: (builder) => ({
        //QUERY
        getFiles: builder.query<IGetFilesResData[], IGetFiles>({
            query: ({folderId}) => ({
                url: `${SERVICE_PREFIX}/${folderId}`,
                method: 'GET',
            }),
            transformResponse: (response: IResponse<IGetFilesResData[]>): IGetFilesResData[] => {
                return response.data;
            },
        }),
    }),
});

export const {
    useGetFilesQuery,
} = filesApi;