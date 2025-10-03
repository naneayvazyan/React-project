export interface IGetClients {
    page: number;
    limit: number;
    search: string
}

export interface IGetClientsResData {
    clients: IClientItem[]
    pagination: IPagination
}

export interface IClientItem {
    id: string
    name: string
    email: string
    userId: string
    whatsApp: string
    isSaved: boolean
    sentTime: null | string
}

export interface ICreateClient {
    name: string;
    email: string;
    whatsApp: string;
}

export interface IClientRow  {
    id: string;
    name?: string;
    email?: string;
    whatsApp?: string;
    actions?: string;
}