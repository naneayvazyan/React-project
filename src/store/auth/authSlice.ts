import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { DEFAULT_ASYNC_STATE } from 'utils/consts';
import { authService } from './authService';

import { IInitialState } from 'types';

const initialState: IInitialState = {
    user: { ...DEFAULT_ASYNC_STATE },
    signIn: { ...DEFAULT_ASYNC_STATE },
    signUp: { ...DEFAULT_ASYNC_STATE },
    verifyEmail: { ...DEFAULT_ASYNC_STATE },
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        signOut: (state) => {
            state.user = { ...DEFAULT_ASYNC_STATE };
            state.signIn = { ...DEFAULT_ASYNC_STATE };
        },
        logout: (state) => {
            localStorage.removeItem('token');
            state.user = { ...DEFAULT_ASYNC_STATE };
            state.signIn = { ...DEFAULT_ASYNC_STATE };
            state.signUp = { ...DEFAULT_ASYNC_STATE };
            state.verifyEmail = { ...DEFAULT_ASYNC_STATE };
        },
        resetAuth: (state, action: PayloadAction<IResetPayload<keyof IInitialState>>) => {
            const { key, resetFields } = action.payload;

            if (!resetFields) {
                state[key] = { ...DEFAULT_ASYNC_STATE };
                return;
            }

            resetFields.forEach((field) => {
                (state[key] as any)[field] = DEFAULT_ASYNC_STATE[field];
            });
        },
    },
    extraReducers: (builder) => {
        builder
            // signIn
            .addCase(authService.signIn.pending, (state) => {
                state.signIn.isLoading = true;
            })
            .addCase(authService.signIn.fulfilled, (state, action) => {
                localStorage.setItem('token', action.payload.data.accessToken);
                state.signIn.data = action.payload.data;
                state.signIn.isLoading = false;
                state.signIn.isSuccess = true;
                state.signIn.isError = false;
            })
            .addCase(authService.signIn.rejected, (state, action) => {
                state.signIn.isLoading = false;
                state.signIn.isSuccess = false;
                state.signIn.isError = true;
                state.signIn.message = action.payload?.message ?? 'An unexpected error occurred';
            })

            // signUp
            .addCase(authService.signUp.pending, (state) => {
                state.signUp.isLoading = true;
            })
            .addCase(authService.signUp.fulfilled, (state, action) => {
                state.signUp.data = action.payload.data;
                state.signUp.isLoading = false;
                state.signUp.isSuccess = true;
                state.signUp.isError = false;
            })
            .addCase(authService.signUp.rejected, (state, action) => {
                state.signUp.isLoading = false;
                state.signUp.isSuccess = false;
                state.signUp.isError = true;
                state.signUp.message = action.payload?.message ?? 'An unexpected error occurred';
            })

            // verifyEmail
            .addCase(authService.verifyEmail.pending, (state) => {
                state.verifyEmail.isLoading = true;
            })
            .addCase(authService.verifyEmail.fulfilled, (state, action) => {
                state.verifyEmail.data = action.payload.data;
                state.verifyEmail.isLoading = false;
                state.verifyEmail.isSuccess = true;
                state.verifyEmail.isError = false;
            })
            .addCase(authService.verifyEmail.rejected, (state) => {
                state.verifyEmail.isLoading = false;
                state.verifyEmail.isSuccess = false;
                state.verifyEmail.isError = true;
            })

            // user
            .addCase(authService.user.pending, (state) => {
                state.user.isLoading = true;
            })
            .addCase(authService.user.fulfilled, (state, action) => {
                state.user.data = action.payload.data;
                state.user.isLoading = false;
                state.user.isSuccess = true;
                state.user.isError = false;
            })
            .addCase(authService.user.rejected, (state) => {
                state.user.isLoading = false;
                state.user.isSuccess = false;
                state.verifyEmail.isError = true;
            });
    },
});

export const authActions = authSlice.actions;
export const { logout } = authSlice.actions;
export default authSlice.reducer;
