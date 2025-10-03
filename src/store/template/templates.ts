import { createApi } from '@reduxjs/toolkit/query/react';
import { customFetchBaseQuery } from 'config/customFetchBaseQuery';
import { SERVICE_PREFIX } from 'store/endpoints';

export const templatesApi = createApi({
    reducerPath: 'api/templates',
    baseQuery: customFetchBaseQuery(),
    endpoints: (builder) => ({
        //QUERY
        getTemplates: builder.query<any, IPaginationQuery>({
            query: (params) => {
                const searchParams = new URLSearchParams({
                    page: params.page.toString(),
                    limit: params.limit.toString(),
                    search: params.search,
                });

                return {
                    url: `${SERVICE_PREFIX.TEMPLATE}?${searchParams}`,
                    method: 'GET',
                };
            },
            keepUnusedDataFor: 10,
            transformResponse: (response: IResponse<any>): any => {
                return response.data
            },
        }),
    }),
});

export const {
    useGetTemplatesQuery,
} = templatesApi;