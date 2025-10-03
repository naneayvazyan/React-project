import { useState, useEffect } from 'react';
import { SCREEN_SIZES } from 'utils/consts/screen';

import { IUseResponsive } from 'types';

export const useResponsive = (): IUseResponsive => {
    const [isMobile, setIsMobile] = useState<boolean>(window.innerWidth < SCREEN_SIZES.LAPTOP);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < SCREEN_SIZES.LAPTOP);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return { isMobile };
};