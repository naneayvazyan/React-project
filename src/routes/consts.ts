export const AUTH_ROUTE = {
    notAuthorized: '/login',
    authorized: '/',
};

export const ROUTE_PATHS = {
    DASHBOARD: '/dashboard',
    TASKS_MY: '/tasks/my',
    TASKS_CREATE: '/tasks/create',
    TASKS_FOLDERS: '/tasks/folders',
    TASKS_FILES: '/tasks/folders/:id',
    CLIENTS: '/clients',
    TEMPLATES: '/templates',
    TEMPLATE_CREATE: '/templates/create',
    SIGNIN: '/login',
    SIGNUP: '/signUp',
    SETTINGS: '/settings',
    VERIFY_EMAIL: '/verify-email',
    GOOGLE_CALLBACK_SUCCESS: '/auth/google/success',
    GOOGLE_CALLBACK_ERROR: '/auth/google/error',
    PAYMENT_SUCCESS: '/success',
    PAYMENT_ERROR: '/fail',
    CREATE_MULTIPLE_CLIENTS: '/create-multiple-clients',
    BULK_SEND_DOCUMENTS: '/bulk-send-documents',
    APPROVE_DOCUMENT: '/sign-document',
    DOWNLOAD: '/download/:taskId',
    PRIVACY_POLICY: '/privacy-policy',
    TERMS_AND_CONDITIONS: '/terms-and-conditions',
    ERROR: '*',
};

export const ALWAYS_ALLOWED_PATHS = [
    ROUTE_PATHS.APPROVE_DOCUMENT,
    ROUTE_PATHS.GOOGLE_CALLBACK_SUCCESS,
    ROUTE_PATHS.GOOGLE_CALLBACK_ERROR,
    ROUTE_PATHS.PAYMENT_SUCCESS,
    ROUTE_PATHS.PAYMENT_ERROR,
    ROUTE_PATHS.PRIVACY_POLICY,
    ROUTE_PATHS.TERMS_AND_CONDITIONS,
    ROUTE_PATHS.VERIFY_EMAIL,
];
