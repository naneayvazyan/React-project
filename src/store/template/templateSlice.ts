import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IDocScroll, IInitialState, IMyTasks, ISearchedFolder, ITemplete } from './templateTypes';
import { templateService } from './templateService';

const initialState: IInitialState = {
    createdTemplate: {} as ITemplete,
    docScroll: { x: 0, y: 0 },
    searchedFolders: [],
    isLoading: false,
    isSuccess: false,
    errorMassage: '',
    myTasks: {} as IMyTasks,
};

const templateSlice = createSlice({
    name: 'template',
    initialState,
    reducers: {
        setDocScroll: (state: IInitialState, action: PayloadAction<IDocScroll>) => {
            state.docScroll = action.payload;
        },
        clearStatusState: (state: IInitialState) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.errorMassage = '';
        },
    },
    extraReducers: (builder: {
        addCase: (
            arg0: any,
            arg1: (state: IInitialState, action: PayloadAction<any>) => void,
        ) => void;
    }) => {
        builder.addCase(
            templateService.getFolders.fulfilled,
            (state: IInitialState, action: PayloadAction<ISearchedFolder[]>) => {
                state.searchedFolders = action.payload;
            },
        );
        builder.addCase(templateService.sendTemplate.pending, (state: IInitialState) => {
            state.isLoading = true;
        });
        builder.addCase(templateService.sendTemplate.fulfilled, (state: IInitialState) => {
            state.isLoading = false;
            state.isSuccess = true; 
        });
        builder.addCase(
            templateService.sendTemplate.rejected,
            (state: IInitialState, action: PayloadAction<IResponse<null, { errors: string }>>) => {
                state.isLoading = false;
                state.errorMassage = action.payload.message;
            },
        );
        builder.addCase(
            templateService.getMyTasks.fulfilled,
            (state: IInitialState, action: PayloadAction<IMyTasks>) => {
                state.myTasks = action.payload;
            },
        );
    },
});

export const templateActions = templateSlice.actions;
export default templateSlice.reducer;
