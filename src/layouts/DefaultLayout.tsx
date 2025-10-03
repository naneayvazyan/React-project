import React, { ReactNode, useEffect, useState } from 'react';

import { useActions, useAuth } from 'hooks';

import { Sidebar } from 'components/organismes/sidebar/DesktopSidebar';
import Header from 'components/molecules/header/DesktopHeader';
import { useLocation } from 'react-router-dom';
import { ROUTE_PATHS } from 'routes/consts';
interface IDefaultLayout {
    children: ReactNode;
}

export const DefaultLayout: React.FC<IDefaultLayout> = ({ children }) => {
    const [isOpenSidebar, setIsOpenSidebar] = useState<boolean>(true);
    const { user } = useActions();
    const { isAuth } = useAuth();
    const location = useLocation();

    useEffect(() => {
        if (isAuth) user();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isAuth]);
    useEffect(() => {
        if (
            location.pathname === ROUTE_PATHS.TASKS_CREATE ||
            location.pathname === ROUTE_PATHS.TEMPLATE_CREATE
        ) {
            setIsOpenSidebar(false);
        }
    }, [location.pathname]);
    return (
        <div>
            <Header />
            <Sidebar isOpenSidebar={isOpenSidebar} setIsOpenSidebar={setIsOpenSidebar} />
            <div
                className={`mt-[80px] bg-neutral-900 duration-300 translate-all ${
                    isOpenSidebar
                        ? 'ml-[300px] rtl:ml-0 rtl:mr-[300px]'
                        : 'ml-[88px] rtl:ml-0 rtl:mr-[80px]'
                }`}
            >
                {children}
            </div>
        </div>
    );
};
