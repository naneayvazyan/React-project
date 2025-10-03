import { RootState } from '../index';

const templateState = (state: RootState) => state.template;

export const template = {
    templateState,
    isLoading: (state: RootState) => state.template.isLoading,
    errorMessage: (state: RootState) => state.template.errorMassage,
    myTasks: (state: RootState) => state.template.myTasks,
};
