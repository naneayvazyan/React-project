import { TypedUseSelectorHook, useSelector, useDispatch } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';

import { notificationsApi } from 'store/notifications/notifications';
import { dashboardApi } from 'store/dashboard/dashboard'
import { templatesApi } from 'store/template/templates'
import { paymentsApi } from 'store/payments/payments'
import { clientsApi } from 'store/clients/clients';
import { foldersApi } from 'store/folders/folders';
import { filesApi } from 'store/files/files';
import { tasksApi } from 'store/tasks/tasks';

import pdfReducer from './pdf/pdfSlice';
import authReducer from './auth/authSlice';
import clientReducer from './client/clientSlice';
import templateReducer from './template/templateSlice';

type DispatchFunc = () => AppDispatch;

export const store = configureStore({
    reducer: {
        pdf: pdfReducer,
        auth: authReducer,
        client: clientReducer,
        template: templateReducer,
        [filesApi.reducerPath]: filesApi.reducer,
        [tasksApi.reducerPath]: tasksApi.reducer,
        [foldersApi.reducerPath]: foldersApi.reducer,
        [clientsApi.reducerPath]: clientsApi.reducer,
        [dashboardApi.reducerPath]: dashboardApi.reducer,
        [templatesApi.reducerPath]: templatesApi.reducer,
        [paymentsApi.reducerPath]: paymentsApi.reducer,
        [notificationsApi.reducerPath]: notificationsApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        })
            .concat(clientsApi.middleware)
            .concat(foldersApi.middleware)
            .concat(filesApi.middleware)
            .concat(tasksApi.middleware)
            .concat(paymentsApi.middleware)
            .concat(dashboardApi.middleware)
            .concat(templatesApi.middleware)
            .concat(notificationsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: DispatchFunc = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
