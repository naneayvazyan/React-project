import { createApi } from '@reduxjs/toolkit/query/react';

import { customFetchBaseQuery } from 'config/customFetchBaseQuery';
import { SERVICE_PREFIX } from 'store/endpoints';

import { IUpdateNotification, INotification } from './notificationsType';

export const notificationsApi = createApi({
    reducerPath: 'api/notifications',
    baseQuery: customFetchBaseQuery(),
    tagTypes: ['Notifications'],
    endpoints: (builder) => ({
        getUserNotifications: builder.query<INotification[], void>({
            query: () => ({
                url: `${SERVICE_PREFIX.NOTIFICATION}/notifications`,
                method: 'GET',
            }),
            transformResponse: (response: IResponse<INotification[]>): INotification[] => {
                return response.data;
            },
            providesTags: ['Notifications'],
        }),
        updateNotifications: builder.mutation<IUpdateNotification, string[]>({
            query: (data) => ({
                url: `${SERVICE_PREFIX.NOTIFICATION}`,
                method: 'PUT',
                body: {
                    notificationIds: data
                },
            }),
            transformResponse: (response: IResponse<IUpdateNotification>): IUpdateNotification => {
                return response.data;
            },
            invalidatesTags: ['Notifications'],
        }),
    }),
});

export const {
    useGetUserNotificationsQuery,
    useUpdateNotificationsMutation,
} = notificationsApi;