import React, { useEffect } from 'react';
import { Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';

import { useRouteTranslation } from 'hooks';
import { useActions } from 'hooks/useActions';
import { ROUTE_PATHS } from 'routes/consts';
import { auth } from 'store/auth/selector';
import { TITLE } from 'utils/consts/auth';
import { IconName } from 'assets/icons';
import { useAppSelector } from 'store';

import { Button, Icon } from 'components';

const VerifyForm: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation()
    const [searchParams] = useSearchParams();
    const { verifyEmail } = useActions();
    const t = useRouteTranslation();
    const { isLoading, isSuccess } = useAppSelector(auth.verifyEmail);

    const token = searchParams.get('token') ?? location?.state?.token;

    useEffect(() => {
        checkToken()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (!token && !location?.state?.token) {
        return <Navigate to={ROUTE_PATHS.SIGNIN} />;
    }

    const checkToken = () => {
        if (token) {
            navigate(window.location.pathname, { state: { token }, replace: true });
            verifyEmail({ token })
        }
    }

    const handleSubmit = () => {
        navigate(ROUTE_PATHS.SIGNIN, { replace: true });
    };

    const statusConfig = !isLoading ? isSuccess
        ? {
            iconName: 'Success',
            iconColor: '#17A25F',
            titleText: TITLE.SUCCESS,
            paddingY: 'pt-[20px] pb-[10px]',
        }
        : {
            iconName: 'Cancel',
            iconColor: '#A22C17',
            titleText: TITLE.ERROR,
            paddingY: 'pt-[46px] pb-[36px]',
        } : {};

    return (
        <div
            className={`w-full h-full flex flex-col relative z-[5] px-[70px] ${statusConfig.paddingY} max-sm:px-[30px]`}
        >
            <div className='flex flex-col gap-10 items-center'>
                <div className='flex items-center justify-center gap-2 rounded-xl w-24 h-24 bg-[#46464621]'>
                    <Icon name={statusConfig.iconName as IconName} size='80px' color={statusConfig.iconColor} />
                </div>

                {!isLoading && <h2 className='text-white text-3xl max-sm:text-xl text-center'>{t(statusConfig.titleText!)}</h2>}
                {isSuccess && (
                    <Button
                        label='Go to Sign In'
                        className='justify-center w-max'
                        onClick={handleSubmit}
                    />
                )}
            </div>
        </div>
    );
};

export default VerifyForm;
