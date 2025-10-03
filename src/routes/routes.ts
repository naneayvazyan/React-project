import { lazy } from 'react';

import { MODAL_CONTEXT_KEY } from 'layouts/provider/type';
import { ROUTE_PATHS } from './consts';

import { type TRoutePageType } from './types';
import { ROLE } from 'utils/enum';

const Error = lazy(() => import('../pages/Error'));
const SignIn = lazy(() => import('../pages/SignIn'));
const SignUp = lazy(() => import('../pages/SignUp'));
const Dashboard = lazy(() => import('../pages/Dashboard'));
const Tasks = lazy(() => import('../pages/Tasks'));
const Clients = lazy(() => import('../pages/Clients'));
const Templates = lazy(() => import('../pages/Templates'));
const CreateTask = lazy(() => import('../pages/CreateTask'));
const Settings = lazy(() => import('../pages/Settings'));
const VerifyEmail = lazy(() => import('../pages/VerifyEmail'));
const CreateMultipleClients = lazy(() => import('../pages/CreateMultipleClients'));
const BulkSendDocuments = lazy(() => import('../pages/BulkSendDocuments'));
const Folders = lazy(() => import('../pages/Folders'));
const ApproveDocument = lazy(() => import('../pages/ApproveDocument'));
const CreateTemplate = lazy(() => import('../pages/CreateTemplate'));
const Download = lazy(() => import('../pages/Download'));
const PaymentSuccess = lazy(() => import('../pages/PaymentSuccess'));
const PaymentError = lazy(() => import('../pages/PaymentError'));
const GoogleCallback = lazy(() => import('../components/molecules/auth/GoogleCallback'));
const GoogleCallbackError = lazy(() => import('../components/molecules/auth/GoogleCallbackError'));
const PrivacyPolicy = lazy(() => import('../pages/PrivacyPolicy'));
const TermsAndConditions = lazy(() => import('../pages/TermsAndConditions'));

const routesList: TRoutePageType[] = [
    {
        path: ROUTE_PATHS.ERROR,
        element: Error,
        isPrivate: false,
        hasLayout: false,
    },
    {
        path: ROUTE_PATHS.GOOGLE_CALLBACK_SUCCESS,
        element: GoogleCallback,
        hasLayout: false,
    },
    {
        path: ROUTE_PATHS.GOOGLE_CALLBACK_ERROR,
        element: GoogleCallbackError,
        hasLayout: false,
    },
    {
        path: ROUTE_PATHS.PAYMENT_SUCCESS,
        element: PaymentSuccess,
        hasLayout: false,
    },
    {
        path: ROUTE_PATHS.PAYMENT_ERROR,
        element: PaymentError,
        hasLayout: false,
    },
    {
        path: ROUTE_PATHS.SIGNIN,
        element: SignIn,
        isPrivate: false,
        hasLayout: false,
    },
    {
        path: ROUTE_PATHS.SIGNUP,
        element: SignUp,
        isPrivate: false,
        hasLayout: false,
    },
    {
        path: ROUTE_PATHS.VERIFY_EMAIL,
        element: VerifyEmail,
        isPrivate: false,
        hasLayout: false,
    },
    {
        path: ROUTE_PATHS.DASHBOARD,
        element: Dashboard,
        isPrivate: true,
        hasLayout: true,
    },
    {
        path: ROUTE_PATHS.TASKS_MY,
        element: Tasks,
        isPrivate: true,
        hasLayout: true,
    },
    {
        path: ROUTE_PATHS.TASKS_CREATE,
        element: CreateTask,
        isPrivate: true,
        hasLayout: true,
        modalKey: MODAL_CONTEXT_KEY.CLIENTS
    },
    {
        path: ROUTE_PATHS.CLIENTS,
        element: Clients,
        isPrivate: true,
        hasLayout: true,
        modalKey: MODAL_CONTEXT_KEY.CLIENTS
    },
    {
        path: ROUTE_PATHS.TEMPLATES,
        element: Templates,
        isPrivate: true,
        hasLayout: true,
        modalKey: MODAL_CONTEXT_KEY.FOLDERS
    },
    {
        path: ROUTE_PATHS.SETTINGS,
        element: Settings,
        isPrivate: true,
        hasLayout: true,
    },
    {
        path: ROUTE_PATHS.CREATE_MULTIPLE_CLIENTS,
        element: CreateMultipleClients,
        isPrivate: true,
        hasLayout: true,
        modalKey: MODAL_CONTEXT_KEY.MULTI_CLIENTS
    },
    {
        path: ROUTE_PATHS.BULK_SEND_DOCUMENTS,
        element: BulkSendDocuments,
        isPrivate: true,
        hasLayout: true,
        modalKey: MODAL_CONTEXT_KEY.MULTI_CLIENTS
    },
    {
        path: ROUTE_PATHS.TASKS_FOLDERS,
        element: Folders,
        isPrivate: true,
        hasLayout: true,
        modalKey: MODAL_CONTEXT_KEY.FOLDERS
    },
    {
        path: ROUTE_PATHS.TEMPLATE_CREATE,
        element: CreateTemplate,
        isPrivate: true,
        hasLayout: true,
        role: ROLE.ADMIN
    },
    {
        path: ROUTE_PATHS.TASKS_FILES,
        element: Folders,
        isPrivate: true,
        hasLayout: true,
        modalKey: MODAL_CONTEXT_KEY.FOLDERS
    },
    {
        path: ROUTE_PATHS.APPROVE_DOCUMENT,
        element: ApproveDocument,
        hasLayout: false,
    },
    {
        path: ROUTE_PATHS.DOWNLOAD,
        element: Download,
        isPrivate: true,
        hasLayout: false,
    },
    {
        path: ROUTE_PATHS.PRIVACY_POLICY,
        element: PrivacyPolicy,
        isPrivate: false,
        hasLayout: false,
    },
    {
        path: ROUTE_PATHS.TERMS_AND_CONDITIONS,
        element: TermsAndConditions,
        isPrivate: false,
        hasLayout: false,
    },
];

export default routesList;
