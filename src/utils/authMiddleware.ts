import { jwtDecode } from 'jwt-decode';
import { ALWAYS_ALLOWED_PATHS, AUTH_ROUTE, ROUTE_PATHS } from '../routes/consts';

interface IDecodedToken {
    exp: number;
    iat: number;
    role?: string;
    userId: string;
}

let navigate: ((path: string) => void) | null = null;

export function setNavigate(fn: (path: string) => void) {
    navigate = fn;
}

export function isTokenValid(): boolean {
    const token = localStorage.getItem('token');
    if (!token) return false;
    try {
        const decoded = jwtDecode<IDecodedToken>(token);
        const currentTime = Date.now() / 1000;
        if (decoded.exp < currentTime) {
            handleTokenExpired();
            return false;
        }
        return true;
    } catch (error) {
        console.error('Token validation error:', error);
        handleTokenExpired();
        return false;
    }
}

export function isTokenExpired(): boolean {
    const token = localStorage.getItem('token');
    if (!token) return true;
    try {
        const decoded = jwtDecode<IDecodedToken>(token);
        const currentTime = Date.now() / 1000;
        return decoded.exp < currentTime;
    } catch (error) {
        console.error('Token expiration check error:', error);
        return true;
    }
}

export function getTokenExpirationTime(): number | null {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
        const decoded = jwtDecode<IDecodedToken>(token);
        return decoded.exp;
    } catch (error) {
        console.error('Error getting token expiration:', error);
        return null;
    }
}

export function getTimeUntilExpiration(): number | null {
    const expirationTime = getTokenExpirationTime();
    if (!expirationTime) return null;
    const currentTime = Date.now() / 1000;
    return Math.max(0, expirationTime - currentTime);
}

export function handleTokenExpired(): void {
    const currentPath = window.location.pathname;

    // Import here to avoid circular dependency
    const { store } = require('../store');
    const { logout } = require('../store/auth/authSlice');
    store.dispatch(logout());
    const ALLOWED_PATHS =[...ALWAYS_ALLOWED_PATHS,ROUTE_PATHS.SIGNUP]
    if (navigate && !ALLOWED_PATHS.includes(currentPath) ) {
        navigate(AUTH_ROUTE.notAuthorized);
    }
}

export function handleUnauthorizedResponse(): void {
    handleTokenExpired();
}

export function validateTokenOnRequest(): boolean {
    if (!isTokenValid()) {
        handleTokenExpired();
        return false;
    }
    return true;
}

export function setupTokenExpirationCheck(): void {
    const checkExpiration = () => {
        if (isTokenExpired()) {
            handleTokenExpired();
        }
    };
    checkExpiration();
    setInterval(checkExpiration, 60000);
}
