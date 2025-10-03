import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IApprovalData, IInitialState, IPlacedField } from './pdfTypes';
import { pdfService } from './pdfService';
import { EConfigType } from 'types/pdf';

const initialState: IInitialState = {
    boxState: [],
    selectedFile: null,
    openedConfigurationIndex: null,
    taskId: null,
    clientId: null,
    isLoading: false,
};

const pdfSlice = createSlice({
    name: 'pdf',
    initialState,
    reducers: {
        createNewBox: (state: IInitialState, action: PayloadAction<IPlacedField[]>) => {
            state.boxState = action.payload;
        },
        resizeBox: (
            state: IInitialState,
            action: PayloadAction<{
                id: string;
                size: { newX: number; newY: number; newWidth: number; newHeight: number };
            }>,
        ) => {
            const { id, size } = action.payload;
            const box = state.boxState.find((f) => f.id === id);

            if (box) {
                box.x = size.newX;
                box.y = size.newY;
                box.width = size.newWidth;
                box.height = size.newHeight;
            }
        },
        selectFile: (state: IInitialState, action: PayloadAction<File>) => {
            state.selectedFile = action.payload;
        },
        removeFile: (state: IInitialState) => {
            state.selectedFile = null;
        },
        editBoxTitle: (
            state: IInitialState,
            action: PayloadAction<{ index: number; title: string }>,
        ) => {
            const { index, title } = action.payload;
            state.boxState[index].title = title;
        },
        openConfiguration: (state: IInitialState, action: PayloadAction<number | null>) => {
            state.openedConfigurationIndex = action.payload;
        },
        setClientToBox: (
            state: IInitialState,
            action: PayloadAction<{ index: number; clientId: string; sendType: EConfigType }>,
        ) => {
            const { clientId, index, sendType } = action.payload;
            state.boxState[index].client = clientId;
            state.boxState[index].sendType = sendType;
        },
        fillValue: (state: IInitialState, action: PayloadAction<{ id: string; value: string }>) => {
            const { value, id } = action.payload;
            state.boxState.find((field) => field.id === id)!.value = value;
        },
        clearTemplateState: (state: IInitialState) => {
            state.boxState = [];
            state.selectedFile = null;
            state.openedConfigurationIndex = null;
            state.taskId = null;
            state.clientId = null;
            state.isLoading = false;
        },
        setTaskAndClientIds: (
            state: IInitialState,
            action: PayloadAction<{ taskId: string; clientId: string }>,
        ) => {
            state.taskId = action.payload.taskId;
            state.clientId = action.payload.clientId;
        },
        setLoading: (state: IInitialState, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },
    },
    extraReducers: (builder: {
        addCase: (
            arg0: any,
            arg1: (state: IInitialState, action: PayloadAction<any>) => void,
        ) => void;
    }) => {
        builder.addCase(pdfService.getApprovalTemplate.pending, (state: IInitialState) => {
            state.isLoading = true;
        });
        builder.addCase(
            pdfService.getApprovalTemplate.fulfilled,
            (state: IInitialState, action: PayloadAction<IApprovalData>) => {
                state.boxState = action.payload.boxState;
                state.selectedFile = action.payload.selectedFile;
                state.isLoading = false;
            },
        );
        builder.addCase(pdfService.getApprovalTemplate.rejected, (state: IInitialState) => {
            state.isLoading = false;
        });
        builder.addCase(
            pdfService.getTemplateById.fulfilled,
            (state: IInitialState, action: PayloadAction<Omit<IApprovalData, 'sender'>>) => {
                state.boxState = action.payload.boxState;
                state.selectedFile = action.payload.selectedFile;
            },
        );
    },
});

export const pdfActions = pdfSlice.actions;
export default pdfSlice.reducer;
