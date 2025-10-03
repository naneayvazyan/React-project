import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IClient, IInitialState } from './clientTypes';
import { clientService } from './clientService';

const initialState: IInitialState = {
    clients: []
};

const clientSlice = createSlice({
    name: 'client',
    initialState,
    reducers: {},
    extraReducers: (builder: {
        addCase: (
            arg0: any,
            arg1: (state: IInitialState, action: PayloadAction<any>) => void,
        ) => void;
    }) => { 
        builder.addCase(clientService.searchClients.fulfilled, (state: IInitialState, action: PayloadAction<IClient[]>) => {
            state.clients = action.payload
        })
    }
});

export const clientActions = clientSlice.actions;
export default clientSlice.reducer;
