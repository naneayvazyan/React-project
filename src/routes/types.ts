import type { FC } from 'react';
import { MODAL_CONTEXT_KEY } from 'layouts/provider/type';
import { ROLE } from 'utils/enum';

export type TRoutePageType = {
    isPrivate?: boolean;
    hasLayout?: boolean;
    path: string;
    element: FC;
    modalKey?: MODAL_CONTEXT_KEY
    role?: ROLE;
};

