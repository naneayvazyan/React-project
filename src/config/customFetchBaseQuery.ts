import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { validateTokenOnRequest, handleUnauthorizedResponse } from 'utils/authMiddleware';

const baseUrl = process.env.REACT_APP_BE_BASE_URL;

export const customFetchBaseQuery = () => fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers) => {
        const token = localStorage.getItem('token');

        if (token) {
            if (!validateTokenOnRequest()) {
                throw new Error('Token expired');
            }
            headers.set('Authorization', `Bearer: ${token}`);
        }

        return headers;
    },
    validateStatus: (response, body) => {
        if (response.status === 401) {
            handleUnauthorizedResponse();
        }
        return response.status < 400;
    },
})