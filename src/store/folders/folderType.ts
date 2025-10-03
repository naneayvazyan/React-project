export interface IGetFoldersTemplatesResData {
    folders: IFolderITem[]
    templates: ITemplateITem[]
}

export interface IFolderITem {
    id: string,
    name: string,
    parentId: string,
    createdAt: string,
    updatedAt: string,
    fileCount: number,
    folderCount: number,
}

export interface IFilesItem {
    id: string
    name: string
    path: string
    folderId: string
}

export interface ITemplateITem {
    id: string
    name: string
    fileId: string
    folderId: string
    file: IFilesItem
}

export interface ICreateFolder {
    folderName: string;
    parentId: string | null;
}

export interface IDeleteFolder {
    folderId: string
}

export interface IGetFolders {
    parentId: string;
    search: string
}

export interface IEditTemplate {
    templateId: string;
    templateName: string
}

export interface IDeleteTemplate {
    deletedTemplate: ITemplateITem,
    deletedFile: IFilesItem
}

export interface IGetTemplatesWithFoldersResData {
    result: {
        id: string,
        name: string,
        createdAt: string,
        templates: {
            id: string,
            fileId: string,
            folderId: string,
            name: string,
            createdAt: Date | null
            file: Omit<IFilesItem, 'folderId'>
            fields: ITemplateFieldsItem[]
        }[]
    }[],
    pagination: IPagination
}

export interface IGetTemplatesWithFoldersFormattedResData extends Omit<IGetTemplatesWithFoldersResData, 'result'> {
    result: IGetTemplatesWithFoldersFormattedItem[]
}

export interface IGetTemplatesWithFoldersFormattedItem {
    name: string
    isGroup: any;
    initiallyExpanded: boolean;
    render: any;
    children: {
        id: string
        name: string
        createdDate: string | null
    }[];
}

export interface ITemplateFieldsItem {
    x: number,
    y: number,
    id: string,
    value: null,
    type: string,
    width: number,
    label: string,
    height: number,
    templateId: string,
    taskId: null | string
    receiverId: null | string,
}