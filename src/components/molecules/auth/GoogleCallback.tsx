import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { ROUTE_PATHS } from 'routes/consts';

const GoogleCallback: React.FC = () => {
    const navigate = useNavigate();
    const [error, setError] = useState<string>('');
    const { t } = useTranslation();

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const token = urlParams.get('token');

        if (token) {
            localStorage.setItem('token', token);

            setTimeout(() => {
                navigate(ROUTE_PATHS.DASHBOARD, { replace: true });
            }, 3000);
        } else {
            setError('No token found in URL');
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (!!error) {
        return (
            <div className='flex flex-col items-center justify-center h-screen bg-blue-900'>
                <div className='bg-red-500 text-white p-4 rounded-lg'>
                    <p>{t(error)}</p>
                </div>
                <button
                    className='mt-4 bg-green-450 text-white px-4 py-2 rounded-lg'
                    onClick={() => navigate(ROUTE_PATHS.SIGNIN)}
                >
                    {t('Back to Sign In')}
                </button>
            </div>
        );
    }

    return (
        <div className='flex flex-col items-center justify-center h-screen bg-blue-900'>
            <div className='animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-green-450'></div>
            <p className='text-white mt-4'>{t("Authenticating")}</p>
        </div>
    );
};

export default GoogleCallback;
