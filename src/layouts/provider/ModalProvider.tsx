import React, { createContext, useState } from "react"

import {
    TFolderModal,
    TClientModal,
    TMultiClientModal,
    MODAL_CONTEXT_KEY,
} from './type';

export interface ModalContextType<T> {
    currentModal: T
    setCurrentModal: React.Dispatch<React.SetStateAction<T>>
    dataForModals: any
    setDataForModals: React.Dispatch<React.SetStateAction<any>>
}

export const ModalContexts: {
    [K in ContextKeys]: React.Context<ModalContextMap[K] | undefined>
} = {
    [MODAL_CONTEXT_KEY.FOLDERS]: createContext<ModalContextType<TFolderModal> | undefined>(undefined),
    [MODAL_CONTEXT_KEY.CLIENTS]: createContext<ModalContextType<TClientModal> | undefined>(undefined),
    [MODAL_CONTEXT_KEY.MULTI_CLIENTS]: createContext<ModalContextType<TMultiClientModal> | undefined>(undefined),
}

export type ModalContextMap = {
    [MODAL_CONTEXT_KEY.FOLDERS]: ModalContextType<TFolderModal>
    [MODAL_CONTEXT_KEY.CLIENTS]: ModalContextType<TClientModal>
    [MODAL_CONTEXT_KEY.MULTI_CLIENTS]: ModalContextType<TMultiClientModal>
}

export type ContextKeys = keyof ModalContextMap

interface ModalProviderProps {
    type: ContextKeys
    children: React.ReactNode
}

export const ModalProvider: React.FC<ModalProviderProps> = ({ type, children }) => {
    const ModalContext = ModalContexts[type]

    const [currentModal, setCurrentModal] = useState<any>("")
    const [dataForModals, setDataForModals] = useState<any>(null)

    return (
        <ModalContext.Provider value={{ currentModal, setCurrentModal, dataForModals, setDataForModals }}>
            {children}
        </ModalContext.Provider>
    )
}