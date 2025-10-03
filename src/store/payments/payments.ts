import { createApi } from '@reduxjs/toolkit/query/react';

import { customFetchBaseQuery } from 'config/customFetchBaseQuery';
import { PAYMENTS_API } from '../endpoints';
import { IGetHistory, IPackage } from './paymentsType';
import { customFetchBaseQueryErrorHandler } from 'utils';

const PAYMENT_PREFIX = 'payments';

export const paymentsApi = createApi({
    reducerPath: 'api/payments',
    baseQuery: customFetchBaseQuery(),
    endpoints: (builder) => ({
        //QUERY
        getPackages: builder.query<IPackage[], null>({
            query: () => ({
                url: `${PAYMENTS_API.PACKAGES}`,
                method: 'GET',
            }),
            transformResponse: (response: IResponse<IPackage[]>): IPackage[] => {
                return response.data;
            },
        }),
        getPaymentHistory: builder.query<any, IGetHistory>({
            query: (params) => {
                const searchParams = new URLSearchParams({
                    page: params.page.toString(),
                    limit: params.limit.toString(),
                });

                return {
                    url: `${PAYMENT_PREFIX}/${PAYMENTS_API.HISTORY}?${searchParams.toString()}`,
                    method: 'GET',
                };
            },
            transformResponse: (response: IResponse<any>): any => {
                return response.data;
            },
        }),

        //MUTATION File
        cechkout: builder.mutation<IResponse<any>, { packageId: string, language: string }>({
            query: (data) => {
                return {
                    url: `${PAYMENT_PREFIX}/${PAYMENTS_API.CHECKOUT}`,
                    method: 'POST',
                    body: data,
                };
            },
            transformErrorResponse: (response: CustomFetchBaseQueryError): { message: string } => {
                return customFetchBaseQueryErrorHandler(response);
            },
        }),
    }),
});

export const { useGetPackagesQuery, useCechkoutMutation, useGetPaymentHistoryQuery } = paymentsApi;
