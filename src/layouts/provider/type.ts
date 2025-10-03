export type TClientModal = "create-client" | "edit-client" | "delete-client" | ""

export type TMultiClientModal =  "edit-multi-client" | "creat-multi-clients" | "create-multi-clients-failed" | "create-multi-clients-success" | ""

export type TFolderModal = "create-folder" | "edit-folder" | "delete-folder" | "send-file" | "edit-template" | "delete-template" | ""

export enum MODAL_CONTEXT_KEY {
   CLIENTS,
   FOLDERS,
   MULTI_CLIENTS
}