import { DEFAULT_ASYNC_STATE } from 'utils/consts';
import { ModalContextType } from 'layouts/provider/ModalProvider';
import React from 'react';

declare global {
    interface IResponse<D = null, ED = null> {
        code: number
        data: D
        errorData: ED
        message: string
    }

    interface IRejectValue<D = null, ED = null> {
        rejectValue: IResponse<D, ED>;
    }

    interface IResetPayload <K>{
        key: K;
        resetFields?: Array<keyof typeof DEFAULT_ASYNC_STATE>;
    }

    interface IPagination {
        page: number
        limit: number
        total: number
        hasMore: boolean
        totalPages: number
        totalCount?: number
    }

    interface IPaginationQuery {
        page: number;
        limit: number;
        search: string
    }

    interface CustomFetchBaseQueryError extends FetchBaseQueryError {
        status: number;
        data: any
    }

    interface IUseModalContext<D, T> extends ModalContextType {
        currentModal: T
        setDataForModals: React.Dispatch<React.SetStateAction<any>>
        setCurrentModal: React.Dispatch<React.SetStateAction<T>>
        dataForModals: D
    }
}

export {}