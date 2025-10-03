import { jwtDecode } from 'jwt-decode';

interface IDecodedToken {
    exp: number;
    iat: number;
    role?: string;
    userId: string;
}

export const tokenUtils = {

    getToken: (): string | null => {
        return localStorage.getItem('token');
    },

    setToken: (token: string): void => {
        localStorage.setItem('token', token);
    },

    removeToken: (): void => {
        localStorage.removeItem('token');
    },

    hasToken: (): boolean => {
        return !!localStorage.getItem('token');
    },

    decodeToken: (token: string): IDecodedToken | null => {
        try {
            return jwtDecode<IDecodedToken>(token);
        } catch (error) {
            console.error('Error decoding token:', error);
            return null;
        }
    },

    getTokenExpiration: (token: string): number | null => {
        const decoded = tokenUtils.decodeToken(token);
        return decoded?.exp || null;
    },

    isTokenExpired: (token: string): boolean => {
        const expiration = tokenUtils.getTokenExpiration(token);
        if (!expiration) return true;
        
        const currentTime = Date.now() / 1000;
        return expiration < currentTime;
    },

    getTimeUntilExpiration: (token: string): number | null => {
        const expiration = tokenUtils.getTokenExpiration(token);
        if (!expiration) return null;
        
        const currentTime = Date.now() / 1000;
        return Math.max(0, expiration - currentTime);
    },

    willExpireSoon: (token: string, minutes: number = 5): boolean => {
        const timeUntilExpiration = tokenUtils.getTimeUntilExpiration(token);
        if (timeUntilExpiration === null) return true;
        
        return timeUntilExpiration < (minutes * 60);
    },

    getUserRole: (token: string): string | undefined => {
        const decoded = tokenUtils.decodeToken(token);
        return decoded?.role;
    },

    getUserId: (token: string): string | null => {
        const decoded = tokenUtils.decodeToken(token);
        return decoded?.userId || null;
    },
}; 