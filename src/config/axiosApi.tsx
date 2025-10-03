import { ReactNode, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import axios, { AxiosError, AxiosResponse } from 'axios';
import { setNavigate, setupTokenExpirationCheck, validateTokenOnRequest, handleUnauthorizedResponse } from 'utils/authMiddleware';

interface Props {
    children: ReactNode;
}

const baseUrl = process.env.REACT_APP_BE_BASE_URL;

const axiosApi = axios.create({
    withCredentials: false,
    baseURL: baseUrl,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 60000,
});

const getLocalAccess = () => {
    return localStorage.getItem('token');
};

axiosApi.interceptors.request.use(
    async (config) => {
        const token = getLocalAccess();

        if (token) {
            if (!validateTokenOnRequest()) {
                return Promise.reject(new Error('Token expired'));
            }
            config.headers['Authorization'] = `Bearer: ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error),
);

export const AxiosInterceptor: React.FC<Props> = ({ children }: Props) => {
    const navigate = useNavigate();
    useEffect(() => {
        setNavigate(navigate);
        setupTokenExpirationCheck();

        const resInterceptor = (response: AxiosResponse) => {
            return response;
        };
        
        const errInterceptor = (error: AxiosError) => {
            if (error.response && error.response.status === 401) {
                handleUnauthorizedResponse();
            }

            return Promise.reject(error);
        };
        
        const interceptor = axiosApi.interceptors.response.use(resInterceptor, errInterceptor);

        return () => {
            axiosApi.interceptors.response.eject(interceptor);
        };
    }, [navigate]);

    return <>{children}</>;
};

export default axiosApi;
