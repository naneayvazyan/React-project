export const SERVICE_PREFIX = {
    TASK: 'tasks',
    TEMPLATE: 'templates',
    NOTIFICATION: 'notifications',
};

export const AUTH_API = {
    USER: 'user/me',
    SIGN_UP: 'signup',
    SIGN_IN: 'signin',
    VERIFY_EMAIL: 'verify-email',
    CHANGE_PASSWORD: 'change-password',
};

export const CLIENT_API = {
    CLIENTS: 'clients',
    CREATE_CLIENT: 'create-client',
    EDIT_CLIENT: 'edit-client',
    DELETE_CLIENT: 'delete-client',
    DOWNLOAD_TEMPLATE: '/download-template',
    CREATE_BATCH_CLIENTS: 'create-batch-clients',
    GET_BATCH_PROGRESS: 'batch/progress',
    SEARCH: 'search',
};

export const TEMPLATE_API = {
    SEND: 'create',
    GET: '',
    GET_MY_TASKS: 'tracks',
    EDIT_TEMPLATE: 'edit-template',
    DELETE_TEMPLATE: 'delete-template',
    GET_TEMPLATES_FOLDERS: 'get-templates-with-folders',
};

export const TASK_API = {
    GET: '',
    SEND: 'create',
    GET_MY_TASKS: 'tasks',
    BULK_CREATE: 'bulk-create',
    CANCEL_TASK: 'cancel-task',
    SEND_REMINDER: 'send-reminder',
    FILL_FIELDS: 'fill-fields',
    FILLED_PDF: 'filled-pdf',
}

export const FOLDER_API = {
    FOLDERS: 'folders',
    EDIT_FOLDER: 'edit-folder',
    CREATE_FOLDER: 'create-folder',
    DELETE_FOLDER: 'delete-folder',
    GET_FOLDERS_FILES: 'folder-file',
};

export const DASHBOARD_API = {
    SUMMARY: 'summary',
};

export const PAYMENTS_API={
    PACKAGES:"packages",
    CHECKOUT:"checkout",
    HISTORY:"history"
}
