import { RootState } from 'store';

const user = (state: RootState) => state.auth.user;
const signIn = (state: RootState) => state.auth.signIn;
const signUp = (state: RootState) => state.auth.signUp;
const verifyEmail = (state: RootState) => state.auth.verifyEmail;

export const auth = { signIn, signUp, verifyEmail, user };
