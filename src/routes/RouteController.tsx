import React, { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

import { ALWAYS_ALLOWED_PATHS, AUTH_ROUTE, ROUTE_PATHS } from './consts';
import { useResponsive } from 'hooks';
import { isTokenValid, handleTokenExpired } from 'utils/authMiddleware';

import { DefaultLayout } from 'layouts/DefaultLayout';
import { MobileLayout } from 'layouts/MobileLayout';
import { ROLE } from 'utils/enum';

interface IRouteControllerProps {
    isPrivate?: boolean;
    children: ReactNode;
    path: string;
    hasLayout?: boolean;
    role?: string;
}

interface IDecodedToken {
    exp: number
    iat: number
    role?: string
    userId: string
}

export const RouteController: React.FC<IRouteControllerProps> = ({
    children,
    isPrivate,
    path,
    hasLayout,
    role
}) => {
    const { isMobile } = useResponsive();
    const location = useLocation();
    if (ALWAYS_ALLOWED_PATHS.includes(location.pathname)) {
        return <>{children}</>;
    }
    const isAuth = isTokenValid();
    let userRole: string | undefined;

    if (isAuth) {
        try {
            const token = localStorage.getItem('token');
            if (token) {
                const decoded = jwtDecode<IDecodedToken>(token);
                userRole = decoded?.role;
            }
        } catch (error) {
            console.error('Error decoding token:', error);
            handleTokenExpired();
            return <Navigate to={ROUTE_PATHS.SIGNIN} replace />;
        }
    }

    if (location.pathname === '/') {
        if (isAuth) {
            return <Navigate to={ROUTE_PATHS.DASHBOARD} replace />;
        } else {
            return <Navigate to={ROUTE_PATHS.SIGNIN} replace />;
        }
    }

    if ((!isAuth && isPrivate) || (role && userRole !== ROLE.ADMIN)) return <Navigate to={AUTH_ROUTE.notAuthorized} />;

    if (isAuth && !isPrivate) return <Navigate to={AUTH_ROUTE.authorized} />;

    return hasLayout ? (
        isMobile ? (
            <MobileLayout>{children}</MobileLayout>
        ) : (
            <DefaultLayout>{children}</DefaultLayout>
        )
    ) : (
        <>{children}</>
    );
};
