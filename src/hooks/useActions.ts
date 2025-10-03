import { bindActionCreators } from '@reduxjs/toolkit';

import { authService } from 'store/auth/authService';
import { authActions } from 'store/auth/authSlice';
import { pdfService } from 'store/pdf/pdfService';
import { pdfActions } from 'store/pdf/pdfSlice';
import { clientService } from 'store/client/clientService';
import { clientActions } from 'store/client/clientSlice';
import { templateService } from 'store/template/templateService';
import { templateActions } from 'store/template/templateSlice';
import { clientsService } from "store/clients/clientsService"

import { useAppDispatch } from 'store';

const actions = {
    ...pdfService,
    ...pdfActions,
    ...authService,
    ...authActions,
    ...clientService,
    ...clientActions,
    ...templateActions,
    ...clientsService,
    ...templateService
};

export const useActions = () => {
    const dispatch = useAppDispatch();

    return bindActionCreators(actions, dispatch);
};
