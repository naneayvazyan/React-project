export interface IClient {
    id: string;
    name: string;
    email?: string;
    whatsApp?: string;
    isSaved?: boolean;
}

export interface IInitialState {
    clients: IClient[]
}