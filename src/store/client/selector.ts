import { RootState } from '../index';

const clientState = (state: RootState) => state.client;

export const client = { clientState };
