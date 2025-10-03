import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { ROUTE_PATHS } from 'routes/consts';

import { IUseAuth } from 'types';

export const useAuth = (): IUseAuth => {
    const token = localStorage.getItem('token');

    const [isAuth, setIsAuth] = useState<boolean>(false);
    const navigate = useNavigate();

    useEffect(() => {
        const validateToken = () => {
            if (!token) {
                setIsAuth(false);
                return;
            }

            try {
                const decoded = jwtDecode(token);
                setIsAuth(!!decoded);
            } catch {
                localStorage.removeItem('token');
                navigate(ROUTE_PATHS.SIGNIN, { replace: true });
            }
        };

        validateToken();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [navigate]);

    return { isAuth, token };
};

