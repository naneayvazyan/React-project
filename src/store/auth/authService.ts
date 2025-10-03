import { createAsyncThunk } from '@reduxjs/toolkit';

import { authActions } from 'store/auth/authSlice';
import errorHandler from 'utils/errorHandler';
import { AUTH_API } from 'store/endpoints';
import axiosApi from 'config/axiosApi';

import {
    ISignIn,
    ISignUp,
    IUserResData,
    IVerifyEmail,
    ISignUpResData,
    ISignInResData,
    IVerifyEmailResData,
} from 'types';

const SERVICE_PREFIX = 'auth';

const signUp = createAsyncThunk<IResponse<ISignUpResData>, ISignUp, IRejectValue>(
    `${SERVICE_PREFIX}/signup`,
    async (payload, thunkAPI) => {
        try {
            const response = await axiosApi.post(`${SERVICE_PREFIX}/${AUTH_API.SIGN_UP}`, payload);

            return thunkAPI.fulfillWithValue(response.data);
        } catch (error) {
            return thunkAPI.rejectWithValue(errorHandler(error));
        }
    },
);

const signIn = createAsyncThunk<IResponse<ISignInResData>, ISignIn, IRejectValue>(
    `${SERVICE_PREFIX}/signin`,
    async (payload: ISignIn, thunkAPI) => {
        try {
            const response = await axiosApi.post(`${SERVICE_PREFIX}/${AUTH_API.SIGN_IN}`, payload);

            return thunkAPI.fulfillWithValue(response.data);
        } catch (error) {
            return thunkAPI.rejectWithValue(errorHandler(error));
        }
    },
);

const verifyEmail = createAsyncThunk<IResponse<IVerifyEmailResData>, IVerifyEmail, IRejectValue>(
    `${SERVICE_PREFIX}/verify-email`,
    async (payload, thunkAPI) => {
        try {
            const response = await axiosApi.post(
                `${SERVICE_PREFIX}/${AUTH_API.VERIFY_EMAIL}`,
                payload,
            );

            return thunkAPI.fulfillWithValue(response.data);
        } catch (error) {
            return thunkAPI.rejectWithValue(errorHandler(error));
        }
    },
);

const user = createAsyncThunk<IResponse<IUserResData>, void, IRejectValue>(
    `${SERVICE_PREFIX}/user`,
    async (_, thunkAPI) => {
        try {
            const response = await axiosApi.get(`/${AUTH_API.USER}`);
            
            return thunkAPI.fulfillWithValue(response.data);
        } catch (error) {
            return thunkAPI.rejectWithValue(errorHandler(error));
        }
    },
);

export const changePassword = async (payload:{ previousPassword: string, newPassword: string }) => {
    try {
        const response = await axiosApi.post(
            `user/${AUTH_API.CHANGE_PASSWORD}`,
            payload,
        );
        return response.data;
    } catch (error) {
        return error;
    }
};

export const signOutThunk = createAsyncThunk('auth/signOut', async (_, { dispatch }) => {
    localStorage.clear();
    sessionStorage.clear();
    dispatch(authActions.signOut());
    return true;
});

export const authService = { signUp, signIn, signOutThunk, verifyEmail, user };
