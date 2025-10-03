import { IAsyncOperationState } from 'types';
import { IPackage } from '../payments/paymentsType';

export interface IInitialState {
    user: IAsyncOperationState<IUserResData>;
    signIn: IAsyncOperationState<ISignInResData>;
    signUp: IAsyncOperationState<ISignUpResData>;
    verifyEmail: IAsyncOperationState<IVerifyEmailResData>;
}

export interface ISignIn {
    email: string;
    password: string;
}

export interface ISignUp {
    name: string;
    email: string;
    surname: string;
    password: string;
    phoneNumber: string;
}

export interface IVerifyEmail {
    token: string;
}

export interface ISignUpResData {
    id: string;
    name: string;
    email: string;
}

export interface ISignInResData {
    accessToken: string;
}

export interface IVerifyEmailResData {
    accessToken: string;
}

export interface IUserResData {
    id: string;
    name: string;
    email: string;
    surname: string;
    isAdmin: boolean;
    phoneNumber: string;
    isVerified: boolean;
    signature: string | null;
    subscriptionId: string | null;
    googleId: string | null;
    provider: string | null;
    Subscriptions: ISubscription[];
}

export interface ISubscription {
  id: string;
  userId: string;
  packageId: string;
  startDate: string; 
  endDate: string;   
  isActive: boolean;
  lowProfileId: string | null;
  documentLimit: number;
  contactLimit: number;
  package: IPackage;
}
