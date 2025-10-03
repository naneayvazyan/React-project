import React, { ReactNode, useEffect, useState } from 'react';
import { MobileHeader } from 'components/molecules/header/MobileHeader';
import { MobileSidebar } from 'components/organismes/sidebar/MobileSidebar';
import { useActions, useAuth } from 'hooks';

interface IMobileLayout {
    children: ReactNode;
}

export const MobileLayout: React.FC<IMobileLayout> = ({ children }) => {
    const [isOpenSidebar, setIsOpenSidebar] = useState<boolean>(false);
    const { user } = useActions();
    const { isAuth } = useAuth();

    useEffect(() => {
        if (isAuth) user();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isAuth]);

    return (
        <div>
            <MobileHeader setIsOpenSidebar={setIsOpenSidebar} />
            <MobileSidebar isOpenSidebar={isOpenSidebar} setIsOpenSidebar={setIsOpenSidebar} />
            <div className={`mt-[70px] bg-neutral-900  duration-300 translate-all`}>
                {children}
            </div>
        </div>
    );
};
