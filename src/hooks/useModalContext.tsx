import React, { useContext } from "react"
import { ContextKeys, ModalContextMap, ModalContexts } from 'layouts/provider/ModalProvider';

export const useModalContext = <T extends ContextKeys>(type: T): NonNullable<ModalContextMap[T]> => {
    const context = useContext(ModalContexts[type] as React.Context<ModalContextMap[T] | undefined>);

    if (!context) {
        throw new Error(`useModalContext must be used within a ModalProvider with type ${type}`);
    }

    return context;
}