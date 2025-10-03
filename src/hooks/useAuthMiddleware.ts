import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  setNavigate,
  setupTokenExpirationCheck,
  isTokenValid,
  isTokenExpired,
  getTokenExpirationTime,
  getTimeUntilExpiration,
  handleTokenExpired,
  validateTokenOnRequest
} from 'utils/authMiddleware';

export const useAuthMiddleware = () => {
    const navigate = useNavigate();

    useEffect(() => {
        setNavigate(navigate);
        setupTokenExpirationCheck();
    }, [navigate]);

    return {
        isTokenValid,
        isTokenExpired,
        getTokenExpirationTime,
        getTimeUntilExpiration,
        handleTokenExpired,
        validateTokenOnRequest,
    };
}; 